/**
 * "Input, layers, output": the scroll-driven 3D world behind the home page.
 * No React in here; WorldStage mounts it and mount.ts drives it. Every shape and picture is made in code:
 * no downloaded models, textures or fonts.
 */
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Reflector } from 'three/addons/objects/Reflector.js'
import {
  BlendFunction, BloomEffect, ChromaticAberrationEffect, EffectComposer,
  EffectPass, NoiseEffect, RenderPass, VignetteEffect,
} from 'postprocessing'
import { drawProjectArt, type ArtKind } from './art'

export type Tier = 'high' | 'mid'
export interface Project { title: string; fact: string; art: ArtKind }
export type Canvas2D = { width: number; height: number; getContext(type: '2d'): CanvasRenderingContext2D | null }

export interface WorldOptions {
  renderer: THREE.WebGLRenderer
  width: number
  height: number
  tier: Tier
  palette: Palette
  headline: string[]
  projects: Project[]
  displayFont: string
  monoFont: string
  makeCanvas: (w: number, h: number) => Canvas2D
}

/** The active theme's colours, read from its CSS tokens by WorldStage. */
export interface Palette { bg: string; accent: string; ink: string }

const mix = (a: string, b: string, t: number) => `#${new THREE.Color().lerpColors(new THREE.Color(a), new THREE.Color(b), t).getHexString()}`

/** Everything coloured in the scene, derived from the three theme colours. */
const lookFrom = (p: Palette) => ({
  bg: p.bg, leakA: mix(p.bg, p.accent, 0.045), leakB: mix(p.bg, p.ink, 0.006), dust: ['#c9d3da', '#8fa0ac', p.accent],
  accentShare: 0.14, key: '#ffffff', rim: p.accent, warm: '#e7d9c4', hot: p.accent, iridescence: 0.35, bloom: 0.55,
})

/* World layout, top to bottom, in scene units. */
const Y = { mark: 0, headline: -8, stackTop: -15, cardStep: 4.1, floor: -44.5, output: -42.2 }
const CARD_START = Y.stackTop - 2

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const smooth = (a: number, b: number, v: number) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t) }
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** Small seeded generator, so every visitor and every test sees the same world. */
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export class World {
  readonly scene = new THREE.Scene()
  readonly camera = new THREE.PerspectiveCamera(36, 1, 0.1, 90)
  private composer: EffectComposer | null = null
  private mark!: THREE.Mesh
  private headline!: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>
  private dust!: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>
  private leak!: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>
  private stack!: THREE.InstancedMesh
  private ring = new THREE.Group()
  private water: Reflector | null = null
  private rimLight!: THREE.PointLight
  private trace!: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>
  private v3 = new THREE.Vector3()
  private aspect = 1
  private look: ReturnType<typeof lookFrom>
  private cells: { x: number; y: number; z: number; phase: number; r: number }[] = []
  private m4 = new THREE.Matrix4()
  private environment: THREE.WebGLRenderTarget | null = null

  constructor(private o: WorldOptions) {
    const c = (this.look = lookFrom(o.palette))
    const r = o.renderer
    r.toneMapping = THREE.ACESFilmicToneMapping
    r.toneMappingExposure = 1.05
    r.transmissionResolutionScale = o.tier === 'high' ? 0.6 : 0.4 // glass sees a smaller copy of the scene
    this.scene.background = new THREE.Color(c.bg)
    this.scene.fog = new THREE.FogExp2(c.bg, 0.034)

    this.buildEnvironment()
    this.buildLeak()
    this.buildMark()
    this.buildTrace()
    this.buildHeadline()
    this.buildStack()
    this.buildCards()
    this.buildDust()
    if (o.tier === 'high') this.buildWater()
    this.buildEffects()
    this.resize(o.width, o.height)
  }

  /** Studio softboxes drawn in code and baked once: this is what the glass and metal reflect. */
  private buildEnvironment() {
    const c = this.look
    const room = new THREE.Scene()
    room.background = new THREE.Color('#050608')
    const box = (color: string, power: number, pos: [number, number, number], size: [number, number]) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(...size),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }),
      )
      m.position.set(...pos); m.lookAt(0, 0, 0); room.add(m)
    }
    box(c.key, 14, [0, 7, 2], [8, 2.4])
    box(c.key, 10, [-6, 1, 4], [1.3, 9])
    box(c.key, 5, [5, 2, 6], [0.8, 7])
    box(c.rim, 9, [7, 0, -1], [0.5, 8])
    box(c.warm, 2.4, [2, -6, 4], [6, 1.2])
    box(c.key, 3, [0.5, 1.5, 8], [0.5, 4])
    const pmrem = new THREE.PMREMGenerator(this.o.renderer)
    this.environment = pmrem.fromScene(room, 0.02)
    this.scene.environment = this.environment.texture
    pmrem.dispose()
    room.traverse((n) => { if (n instanceof THREE.Mesh) { n.geometry.dispose(); n.material.dispose() } })

    this.rimLight = new THREE.PointLight(c.rim, 60, 22, 2)
    const key = new THREE.DirectionalLight(c.key, 1.1); key.position.set(-3, 6, 5)
    this.scene.add(this.rimLight, key)
  }

  /** Soft light coming in from the frame's edge. Dithered, so dark gradients do not band. */
  private buildLeak() {
    const c = this.look
    this.leak = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        depthTest: false, depthWrite: false, fog: false,
        uniforms: { uBg: { value: new THREE.Color(c.bg) }, uA: { value: new THREE.Color(c.leakA) }, uB: { value: new THREE.Color(c.leakB) }, uP: { value: 0 }, uAspect: { value: 1 } },
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }`,
        fragmentShader: `
          varying vec2 vUv; uniform vec3 uBg, uA, uB; uniform float uP, uAspect;
          float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
          void main(){
            vec2 p = vec2(vUv.x * uAspect, vUv.y);
            float a = smoothstep(.95, 0., distance(p, vec2(-.12, 1.02 - uP * .5)));
            float b = smoothstep(1.0, 0., distance(p, vec2(uAspect * uP, -.25)));
            vec3 col = uBg + uA * a * a * .85 + uB * b * b * .8;
            col += (hash(gl_FragCoord.xy) - .5) / 255.;
            gl_FragColor = vec4(col, 1.);
          }`,
      }),
    )
    this.leak.frustumCulled = false
    this.leak.renderOrder = -10
    this.scene.add(this.leak)
  }

  /** The personal mark: a thick glass "D" with a square counter. Replace the outline with your own. */
  private buildMark() {
    const c = this.look
    const s = new THREE.Shape()
    s.moveTo(-1.05, -1.35); s.lineTo(0.1, -1.35)
    s.bezierCurveTo(1.75, -1.35, 1.75, 1.35, 0.1, 1.35)
    s.lineTo(-1.05, 1.35); s.closePath()
    const h = new THREE.Path()
    h.moveTo(-0.42, -0.72); h.lineTo(-0.42, 0.72); h.lineTo(0.08, 0.72)
    h.bezierCurveTo(0.86, 0.72, 0.86, -0.72, 0.08, -0.72); h.closePath()
    s.holes.push(h)
    const hi = this.o.tier === 'high'
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.42, bevelEnabled: true, bevelThickness: 0.16, bevelSize: 0.14, bevelSegments: hi ? 10 : 5, curveSegments: hi ? 48 : 24 })
    g.center()
    this.mark = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({
      color: '#ffffff', roughness: 0.04, metalness: 0, transmission: 1, thickness: 1.1, ior: 1.32,
      dispersion: hi ? 5 : 0, iridescence: c.iridescence, iridescenceIOR: 1.3, envMapIntensity: 1.9,
      attenuationColor: new THREE.Color(c.rim), attenuationDistance: 9,
    }))
    this.scene.add(this.mark)
  }

  /** One bright signal line behind the mark. Glass looks like glass only when it has something to bend. */
  private buildTrace() {
    const c = this.look
    this.trace = new THREE.Mesh(
      new THREE.PlaneGeometry(26, 5),
      new THREE.ShaderMaterial({
        transparent: false, blending: THREE.AdditiveBlending, depthWrite: false,
        uniforms: { uTime: { value: 0 }, uOn: { value: 1 }, uHot: { value: new THREE.Color(c.hot) } },
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
        fragmentShader: `
          varying vec2 vUv; uniform float uTime, uOn; uniform vec3 uHot;
          void main(){
            float x = (vUv.x - .5) * 26., y = (vUv.y - .5) * 5.;
            float env = exp(-x * x * .09);
            float w = env * (sin(x * 3.1 - uTime * 1.6) * .42 + sin(x * 7.3 + uTime * 2.1) * .2 + sin(x * 13.7 - uTime * 3.) * .08);
            float d = abs(y - w) / (1. + env * 1.6);
            float edge = smoothstep(.5, .1, abs(vUv.x - .5));
            vec3 col = mix(uHot, vec3(1.), .55) * (exp(-d * 58.) * 2.2) + uHot * exp(-d * 7.) * .07;
            gl_FragColor = vec4(col * edge * uOn, 1.);
          }`,
      }),
    )
    this.trace.position.set(0, Y.mark, -1.4)
    this.trace.renderOrder = 3
    this.scene.add(this.trace)
  }

  private textTexture(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
    const cv = this.o.makeCanvas(w, h)
    const g = cv.getContext('2d')
    if (!g) throw new Error('2D canvas is not available')
    draw(g)
    const t = new THREE.CanvasTexture(cv as unknown as HTMLCanvasElement)
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 8
    return t
  }

  /**
   * The headline the glass refracts. It must be an OPAQUE material that discards pixels:
   * three.js leaves transparent objects out of what glass can see.
   */
  private buildHeadline() {
    const lines = this.o.headline
    const tex = this.textTexture(2048, 1024, (g) => {
      g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'left'
      let px = 330
      g.font = `700 ${px}px ${this.o.displayFont}`
      const widest = Math.max(...lines.map((l) => g.measureText(l).width))
      px = Math.min(px, (px * 1960) / widest)
      g.font = `700 ${px}px ${this.o.displayFont}`
      lines.forEach((l, i) => g.fillText(l, 40, 512 + (i - (lines.length - 1) / 2) * px * 0.98))
    })
    this.headline = new THREE.Mesh(
      new THREE.PlaneGeometry(9, 4.5, 1, 1),
      new THREE.ShaderMaterial({
        uniforms: { uMap: { value: tex }, uTear: { value: 0 }, uIn: { value: 0 }, uTime: { value: 0 }, uColor: { value: new THREE.Color(this.o.palette.ink) } },
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
        fragmentShader: `
          varying vec2 vUv; uniform sampler2D uMap; uniform float uTear, uIn, uTime; uniform vec3 uColor;
          float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
          void main(){
            vec2 uv = vUv;
            float amount = max(uTear, 1. - uIn);
            float row = floor(uv.y * 46.);
            float n = hash(vec2(row, floor(uTime * 9.)));
            uv.x += (n - .5) * amount * amount * .5 * step(.35, n);      // rows slide sideways
            uv.y += uTear * uTear * .16 * sin(uv.x * 9. + row * .2);      // then the letters melt
            if (uv.x < 0. || uv.x > 1. || uv.y < 0. || uv.y > 1.) discard;
            float a = texture2D(uMap, uv).a;
            float cut = hash(floor(vUv * vec2(210., 105.)));
            if (a < .5 || cut < amount * 1.15 - .1) discard;
            gl_FragColor = vec4(uColor, 1.);
          }`,
      }),
    )
    this.headline.position.set(0, Y.headline, -1.6)
    this.scene.add(this.headline)
  }

  /** The column: 5 x 5 cells per layer, like the feature maps of a small network. One draw call. */
  private buildStack() {
    const c = this.look
    const n = this.o.projects.length
    const layers = Math.ceil((n * Y.cardStep + 4) / 0.62)
    const rand = rng(7)
    for (let l = 0; l < layers; l++) for (let i = 0; i < 25; i++) {
      const gx = (i % 5) - 2, gz = Math.floor(i / 5) - 2
      this.cells.push({ x: gx * 0.36, y: Y.stackTop - l * 0.62, z: gz * 0.36, phase: rand() * 6.28, r: rand() })
    }
    const g = new RoundedBoxGeometry(0.3, 0.16, 0.3, 1, 0.03)
    const m = new THREE.MeshPhysicalMaterial({ color: '#ffffff', metalness: 0.85, roughness: 0.24, iridescence: c.iridescence, envMapIntensity: 1.3 })
    this.stack = new THREE.InstancedMesh(g, m, this.cells.length)
    this.stack.frustumCulled = false
    const cold = new THREE.Color('#7d8a94'), hot = new THREE.Color(c.hot)
    this.cells.forEach((cell, i) => this.stack.setColorAt(i, cell.r > 0.86 ? hot : cold.clone().multiplyScalar(0.4 + cell.r * 0.8)))
    this.scene.add(this.stack)
  }

  /** Frosted project cards on a helix round the column. Each picture is drawn from the project's own subject. */
  private buildCards() {
    const c = this.look
    const hi = this.o.tier === 'high'
    const body = new RoundedBoxGeometry(4.3, 2.75, 0.12, 4, 0.06)
    const face = new THREE.PlaneGeometry(4.1, 2.56)
    const glass = hi
      ? new THREE.MeshPhysicalMaterial({ color: '#dfe7ec', roughness: 0.34, transmission: 1, thickness: 0.7, ior: 1.25, envMapIntensity: 0.7, iridescence: c.iridescence * 0.5 })
      : new THREE.MeshStandardMaterial({ color: '#26303a', roughness: 0.5, metalness: 0.1, transparent: true, opacity: 0.82 })
    this.o.projects.forEach((p, i) => {
      const card = new THREE.Group()
      const slab = new THREE.Mesh(body, glass)
      const tex = this.textTexture(1024, 640, (g) => {
        const shade = g.createLinearGradient(0, 330, 0, 640)
        shade.addColorStop(0, 'rgba(8,9,12,0)'); shade.addColorStop(0.45, 'rgba(8,9,12,0.72)'); shade.addColorStop(1, 'rgba(8,9,12,0.82)')
        g.fillStyle = shade; g.beginPath(); g.roundRect(0, 0, 1024, 640, 18); g.fill()
        drawProjectArt(g, p.art, c.hot)
        g.textAlign = 'left'; g.textBaseline = 'alphabetic'
        g.fillStyle = '#f2f5f7'; g.font = `600 74px ${this.o.displayFont}`; g.fillText(p.title, 56, 520)
        g.fillStyle = '#d3dbe2'; g.font = `500 30px ${this.o.monoFont}`; g.fillText(p.fact, 58, 574)
      })
      const front = new THREE.Mesh(face, new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false }))
      front.position.z = 0.075
      front.renderOrder = 5
      card.add(slab, front)
      const a = i * ((Math.PI * 2) / 3.2)
      card.userData.angle = a
      card.position.set(Math.sin(a) * 2.75, CARD_START - i * Y.cardStep, Math.cos(a) * 2.75)
      card.rotation.y = a
      this.ring.add(card)
    })
    this.scene.add(this.ring)
  }

  /** One cloud of points with four shapes. The graphics card blends between them; nothing is recomputed in JS. */
  private buildDust() {
    const c = this.look
    const n = this.o.tier === 'high' ? 36000 : 12000
    const rand = rng(21)
    const gauss = () => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(6.2832 * rand())
    const p0 = new Float32Array(n * 3), p1 = new Float32Array(n * 3), p2 = new Float32Array(n * 3), p3 = new Float32Array(n * 3)
    const seed = new Float32Array(n * 2), col = new Float32Array(n * 3)
    const cols = c.dust.map((h) => new THREE.Color(h))
    for (let i = 0; i < n; i++) {
      const j = i * 3
      // 0 input: a loose signal, lines of waves running away from the camera
      const line = Math.floor(rand() * 34), x = (rand() - 0.5) * 22, z = 2.5 - line * 0.42
      p0[j] = x; p0[j + 1] = -2.5 + Math.sin(x * 0.9 + line * 0.5) * 0.34 + Math.sin(x * 2.3 - line) * 0.16 * Math.exp(-x * x * 0.03) + gauss() * 0.025; p0[j + 2] = z
      // 1 halo round the headline
      const t = rand() * 6.2832, thread = Math.floor(rand() * 9), loose = rand() < 0.3
      const rad = loose ? 6 + gauss() * 1.6 : 4.9 + thread * 0.32 + Math.sin(t * 3 + thread * 0.8) * 0.45 + gauss() * 0.03
      p1[j] = Math.cos(t) * rad * 1.15; p1[j + 1] = Y.headline + Math.sin(t) * rad * 0.56; p1[j + 2] = loose ? -4 + gauss() * 3 : -2.6 + Math.sin(t * 2 + thread) * 1.3
      // 2 layers: one cluster per project, spread down the column
      const k = Math.floor(rand() * this.o.projects.length), b = k * 2.1 + 2.4, tight = rand() < 0.4 ? 0.62 : 2.1
      if (rand() < 0.5) { // two threads wound round the column
        const u = rand() * (this.o.projects.length * Y.cardStep + 3), arm = rand() < 0.5 ? 0 : Math.PI
        p2[j] = Math.cos(u * 0.9 + arm) * 1.85 + gauss() * 0.05; p2[j + 1] = Y.stackTop + 1 - u + gauss() * 0.05; p2[j + 2] = Math.sin(u * 0.9 + arm) * 1.85 + gauss() * 0.05
      } else { p2[j] = Math.sin(b) * 2.7 + gauss() * tight; p2[j + 1] = CARD_START - k * Y.cardStep - 1 + gauss() * tight; p2[j + 2] = Math.cos(b) * 1.2 - 2.2 + gauss() * tight }
      // 3 output: an ordered sphere
      const bands = 22, q = (Math.floor((1 - (i + 0.5) / n) * bands) + 0.5) / bands * 2 - 1, ph = i * 2.399963, sr = Math.sqrt(1 - q * q), R = i % 9 === 0 ? 2.5 + rand() * 0.7 : 1.75
      p3[j] = Math.cos(ph) * sr * R; p3[j + 1] = Y.output + q * R; p3[j + 2] = Math.sin(ph) * sr * R
      seed[i * 2] = rand(); seed[i * 2 + 1] = rand()
      const pick = rand() < c.accentShare ? cols[2] : cols[rand() < 0.6 ? 0 : 1]
      pick.toArray(col, j)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(p0, 3))
    g.setAttribute('p1', new THREE.BufferAttribute(p1, 3))
    g.setAttribute('p2', new THREE.BufferAttribute(p2, 3))
    g.setAttribute('p3', new THREE.BufferAttribute(p3, 3))
    g.setAttribute('seed', new THREE.BufferAttribute(seed, 2))
    g.setAttribute('color', new THREE.BufferAttribute(col, 3))
    const m = new THREE.ShaderMaterial({
      vertexColors: true,
      // Additive but flagged opaque, on purpose: that keeps the points visible THROUGH the glass.
      transparent: false, blending: THREE.AdditiveBlending, depthWrite: false,
      uniforms: { uStage: { value: 0 }, uTime: { value: 0 }, uPx: { value: 1 }, uFocus: { value: 8 }, uPointer: { value: new THREE.Vector2() } },
      vertexShader: `
        attribute vec3 p1, p2, p3; attribute vec2 seed;
        uniform float uStage, uTime, uPx, uFocus; uniform vec2 uPointer;
        varying vec3 vCol; varying float vA;
        vec3 flow(vec3 p){ return vec3(sin(p.y*1.3+uTime*.5)+sin(p.z*2.1), sin(p.z*1.1+uTime*.4)+sin(p.x*1.9), sin(p.x*1.2+uTime*.45)+sin(p.y*2.3)) * .5; }
        float leg(float s){ return smoothstep(0., 1., clamp((uStage - s - seed.x * .35) / .65, 0., 1.)); }
        void main(){
          float a = leg(0.), b = leg(1.), c = leg(2.);
          vec3 p = mix(mix(mix(position, p1, a), p2, b), p3, c);
          float loose = max(max(a*(1.-a), b*(1.-b)), c*(1.-c)) * 4.;       // breaks apart between two shapes
          p += flow(p * .55 + seed.y * 2.) * (.06 + loose * 1.5);
          vec4 mv = viewMatrix * vec4(p, 1.);
          mv.xy += uPointer * .12 * (seed.x - .5) * 2.;
          float d = -mv.z;
          float blur = clamp(abs(d - uFocus) / uFocus, 0., 1.4);            // cheap depth of field
          float size = (.010 + seed.y * seed.y * seed.y * .034) * (1. + blur * 2.4);
          gl_PointSize = clamp(size * uPx / max(d, .2), 1., 42.);
          vA = (.25 + .65 * seed.x) / (1. + blur * blur * 9.) * smoothstep(.4, 2.2, d) * smoothstep(34., 12., d);
          vCol = color;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        varying vec3 vCol; varying float vA;
        void main(){ float r = length(gl_PointCoord - .5) * 2.; float s = 1. - smoothstep(.55, 1., r); if (s * vA < .004) discard; gl_FragColor = vec4(vCol * s * vA, 1.); }`,
    })
    this.dust = new THREE.Points(g, m)
    this.dust.frustumCulled = false
    this.dust.renderOrder = 4
    this.scene.add(this.dust)
  }

  /** Dark water. The mirror pass only runs while the floor is on screen. */
  private buildWater() {
    const c = this.look
    this.water = new Reflector(new THREE.PlaneGeometry(60, 60), {
      textureWidth: 640, textureHeight: 640, clipBias: 0.003,
      shader: {
        name: 'DarkWater',
        uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, uTime: { value: 0 }, uBg: { value: new THREE.Color(c.bg) } },
        vertexShader: `uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW; void main(){ vUv = textureMatrix * vec4(position,1.); vW = (modelMatrix * vec4(position,1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
        fragmentShader: `
          uniform sampler2D tDiffuse; uniform vec3 uBg; uniform float uTime; varying vec4 vUv; varying vec3 vW;
          void main(){
            vec2 w = vW.xz;
            float r1 = sin(w.x*3.1 + uTime*.9 + sin(w.y*2.3)*1.4), r2 = sin(w.y*7.3 - uTime*1.3 + sin(w.x*1.7)*2.);
            vec4 uv = vUv; uv.xy += vec2(r1 * .012 + r2 * .006, r2 * .02) * uv.w;
            vec3 m = texture2DProj(tDiffuse, uv).rgb;
            float fade = smoothstep(13., 1.5, length(w));
            gl_FragColor = vec4(m * .8 + uBg * .3, fade * .92);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`,
      },
    })
    ;(this.water.material as THREE.ShaderMaterial).transparent = true // fades into the background, so no hard horizon
    this.water.rotation.x = -Math.PI / 2
    this.water.position.y = Y.floor
    this.water.visible = false
    this.scene.add(this.water)
  }

  private buildEffects() {
    const c = this.look, r = this.o.renderer, hi = this.o.tier === 'high'
    this.composer = new EffectComposer(r, { frameBufferType: THREE.HalfFloatType, multisampling: hi ? 4 : 0 })
    this.composer.addPass(new RenderPass(this.scene, this.camera))
    const bloom = new BloomEffect({ mipmapBlur: true, luminanceThreshold: 0.8, luminanceSmoothing: 0.25, intensity: c.bloom, radius: 0.72 })
    const grain = new NoiseEffect({ blendFunction: BlendFunction.OVERLAY, premultiply: false }); grain.blendMode.opacity.value = 0.09
    const vignette = new VignetteEffect({ offset: 0.24, darkness: 0.62 })
    if (hi) {
      this.composer.addPass(new EffectPass(this.camera, bloom, vignette, grain))
      this.composer.addPass(new EffectPass(this.camera, new ChromaticAberrationEffect({ offset: new THREE.Vector2(0.0007, 0.0005), radialModulation: true, modulationOffset: 0.25 })))
    } else this.composer.addPass(new EffectPass(this.camera, bloom, vignette))
  }

  resize(width: number, height: number) {
    this.aspect = width / height
    this.camera.aspect = this.aspect
    this.camera.updateProjectionMatrix()
    this.composer?.setSize(width, height, false)
    this.leak.material.uniforms.uAspect.value = this.aspect
    const px = this.o.renderer.getPixelRatio()
    this.dust.material.uniforms.uPx.value = (height * px) / (2 * Math.tan((this.camera.fov * Math.PI) / 360))
  }

  /** p: page progress 0 to 1. t: seconds. pointer: -1 to 1. The same input always gives the same picture. */
  update(p: number, t: number, pointer = { x: 0, y: 0 }) {
    const n = this.o.projects.length
    const portrait = this.aspect < 1
    const far = portrait ? 1.9 : 1
    const endY = CARD_START - (n - 1) * Y.cardStep

    // One camera move from top to bottom.
    const toHead = smooth(0.06, 0.2, p), toStack = smooth(0.28, 0.375, p), along = clamp01((p - 0.38) / 0.4), toEnd = smooth(0.8, 0.95, p)
    let y = lerp(Y.mark, Y.headline, toHead)
    y = lerp(y, CARD_START, toStack)
    y = lerp(y, endY, along * (p > 0.38 ? 1 : 0))
    y = lerp(y, Y.output + 0.3, toEnd)
    let z = lerp(9.5, 10.6 * (portrait ? 1.0 : 1), toHead)
    z = lerp(z, portrait ? 10.2 : 11.4, toStack); z = lerp(z, 9.4, toEnd)
    // During the projects and at the end the frame moves off centre, which leaves room for the real HTML text.
    const room = toStack * (1 - toEnd), wide = Math.min(1, this.aspect / 1.6)
    const side = portrait ? 0 : (room * 1.35 + toEnd * 2.1) * wide, drop = room * (portrait ? 1.5 : wide < 1 ? 0.9 : 0.5) - toEnd * (portrait ? 2 : 0)
    this.camera.position.set(pointer.x * 0.35 + Math.sin(p * 5) * 0.25 - side, y + pointer.y * 0.2 + toEnd * 0.9 - drop, z * far)
    this.camera.lookAt(-side, y - toEnd * 0.95 - drop, 0)
    this.camera.rotation.z += Math.sin(p * Math.PI * 2) * 0.012

    // Mark: falls with the headline, passes across the letters, then lifts away.
    const exit = smooth(0.27, 0.38, p)
    this.mark.position.set(portrait ? 0 : lerp(1.7, lerp(2.2, 0.9, smooth(0.16, 0.3, p)), toHead), lerp(Y.mark, Y.headline, toHead) + exit * 4.5, 0.9)
    this.mark.rotation.set(Math.sin(t * 0.4) * 0.08 + pointer.y * 0.12, -0.55 + p * 9 + Math.sin(t * 0.3) * 0.1 + pointer.x * 0.2, 0.04)
    this.mark.visible = p < 0.42

    this.trace.visible = p < 0.2
    this.trace.material.uniforms.uTime.value = t; this.trace.material.uniforms.uOn.value = 1 - smooth(0.04, 0.16, p)

    const h = this.headline.material.uniforms
    h.uIn.value = smooth(0.1, 0.18, p); h.uTear.value = smooth(0.29, 0.38, p); h.uTime.value = t
    this.headline.visible = p > 0.09 && p < 0.39
    this.headline.scale.setScalar(portrait ? 0.76 : 1)

    // Column: cells grow where the current project sits.
    this.stack.visible = p > 0.24 && p < 0.93
    if (this.stack.visible) {
      for (let i = 0; i < this.cells.length; i++) {
        const c = this.cells[i], near = Math.exp(-((c.y - y) ** 2) * 0.16)
        const s = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(c.phase + t * 0.6 + c.y * 1.4)) * (0.5 + near)
        const a = c.y * 0.16 + p * 5, ca = Math.cos(a), sa = Math.sin(a)
        this.m4.makeRotationY(-a).scale(this.v3.set(s, s, s)).setPosition(c.x * ca - c.z * sa, c.y, c.x * sa + c.z * ca)
        this.stack.setMatrixAt(i, this.m4)
      }
      this.stack.instanceMatrix.needsUpdate = true
    }

    // Cards: the helix turns so that card i faces the camera when the camera reaches it.
    this.ring.visible = p > 0.24 && p < 0.93
    const at = (CARD_START - y) / Y.cardStep
    const spin = -at * ((Math.PI * 2) / 3.2) + (portrait ? 0 : -0.16)
    this.ring.rotation.y = spin
    this.rimLight.position.set(3.2, y + 1.5, 2.2)

    const d = this.dust.material.uniforms
    d.uStage.value = smooth(0.05, 0.22, p) + smooth(0.27, 0.45, p) + smooth(0.8, 0.95, p)
    d.uTime.value = t; d.uFocus.value = z * far; d.uPointer.value.set(pointer.x, pointer.y)
    this.leak.material.uniforms.uP.value = p

    if (this.water) {
      this.water.visible = p > 0.78
      ;(this.water.material as THREE.ShaderMaterial).uniforms.uTime.value = t
    }
  }

  /** Which project faces the camera, for syncing the real HTML links. -1 when none does. */
  activeProject(p: number) {
    const i = Math.round(clamp01((p - 0.38) / 0.4) * (this.o.projects.length - 1))
    return p > 0.34 && p < 0.84 ? i : -1
  }

  render(dt: number) { this.composer?.render(dt) }

  dispose() {
    this.scene.traverse((n) => {
      const mesh = n as THREE.Mesh
      mesh.geometry?.dispose()
      const mats = mesh.material ? (Array.isArray(mesh.material) ? mesh.material : [mesh.material]) : []
      for (const m of mats) {
        for (const v of Object.values(m)) if (v instanceof THREE.Texture) v.dispose()
        const u = (m as THREE.ShaderMaterial).uniforms
        if (u) for (const k of Object.keys(u)) if (u[k].value instanceof THREE.Texture) u[k].value.dispose()
        m.dispose()
      }
    })
    this.water?.dispose()
    this.environment?.dispose()
    this.composer?.dispose()
  }
}
