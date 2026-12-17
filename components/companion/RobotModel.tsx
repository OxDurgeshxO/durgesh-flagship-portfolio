'use client'

import { useEffect, useMemo, useRef, type MutableRefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import { useAnimations, useGLTF } from '@react-three/drei'
import * as THREE from 'three'

// RobotExpressive by Tomás Laulhé (Quaternius), modified by Don McCurdy. CC0 1.0, from the three.js repo.
export const ROBOT_URL = '/models/robot.glb'

export type Gesture = 'Wave' | 'ThumbsUp' | 'Yes' | 'No' | 'Dance' | 'Jump'
export type Expression = 'Surprised' | 'Sad' | null

interface RobotModelProps {
  /** A new id replays the gesture even when the name repeats. */
  gesture: { name: Gesture; id: number } | null
  expression: Expression
  /** Pointer position relative to the robot, roughly -1..1 on each axis. */
  pointer: MutableRefObject<{ x: number; y: number }>
  reducedMotion: boolean
}

/** Every data-theme defines --primary as hex, which THREE.Color parses directly. */
function readPrimary() {
  const value = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim()
  return new THREE.Color(value || '#22d3ee')
}

export default function RobotModel({ gesture, expression, pointer, reducedMotion }: RobotModelProps) {
  const group = useRef<THREE.Group>(null)
  const { scene, animations, materials } = useGLTF(ROBOT_URL, false, false)
  const { actions, mixer } = useAnimations(animations, group)

  // Retint the stock orange to the active theme so the robot matches all 11 themes.
  useEffect(() => {
    const main = materials.Main as THREE.MeshStandardMaterial | undefined
    const grey = materials.Grey as THREE.MeshStandardMaterial | undefined
    if (grey) {
      grey.color.set('#cbd3dd')
      grey.roughness = 0.45
      grey.metalness = 0.25
    }
    if (!main) return
    main.roughness = 0.35
    main.metalness = 0.2
    const apply = () => main.color.copy(readPrimary())
    apply()
    const observer = new MutationObserver(apply)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
  }, [materials])

  // Head meshes that carry the Angry / Surprised / Sad morph targets.
  const faces = useMemo(() => {
    const found: THREE.Mesh[] = []
    scene.traverse((o) => {
      const mesh = o as THREE.Mesh
      if (mesh.isMesh && mesh.morphTargetDictionary && mesh.morphTargetInfluences) found.push(mesh)
    })
    return found
  }, [scene])

  useEffect(() => {
    actions.Idle?.reset().fadeIn(0.3).play()
  }, [actions])

  // One-shot gesture, then ease back into Idle.
  useEffect(() => {
    if (!gesture || reducedMotion) return
    const action = actions[gesture.name]
    const idle = actions.Idle
    if (!action || !idle) return
    action.reset().setLoop(THREE.LoopOnce, 1)
    action.clampWhenFinished = true
    action.fadeIn(0.2).play()
    idle.fadeOut(0.2)
    const onFinished = (e: { action: THREE.AnimationAction }) => {
      if (e.action !== action) return
      idle.reset().fadeIn(0.3).play()
      action.fadeOut(0.3)
    }
    mixer.addEventListener('finished', onFinished)
    return () => mixer.removeEventListener('finished', onFinished)
  }, [gesture, actions, mixer, reducedMotion])

  useFrame((_, delta) => {
    const ease = Math.min(1, delta * 6)
    for (const mesh of faces) {
      const dict = mesh.morphTargetDictionary!
      const influences = mesh.morphTargetInfluences!
      for (const [name, index] of Object.entries(dict)) {
        const target = name === expression ? 0.8 : 0
        influences[index] += (target - influences[index]) * ease
      }
    }
    if (!group.current || reducedMotion) return
    // Turn the whole body toward the pointer; rotating the head bone would fight the animation mixer.
    const { x, y } = pointer.current
    group.current.rotation.y += (THREE.MathUtils.clamp(x, -1, 1) * 0.7 - group.current.rotation.y) * ease
    group.current.rotation.x += (THREE.MathUtils.clamp(y, -1, 1) * 0.15 - group.current.rotation.x) * ease
  })

  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[3, 4, 4]} intensity={2.4} />
      <directionalLight position={[-4, 2, -2]} intensity={1.2} />
      <group ref={group} position={[0, -1.12, 0]} scale={0.4} dispose={null}>
        <primitive object={scene} />
      </group>
    </>
  )
}

// robot.glb uses neither Draco nor Meshopt. drei enables both by default, and the Meshopt
// decoder compiles WebAssembly, which the site CSP blocks (no 'wasm-unsafe-eval').
useGLTF.preload(ROBOT_URL, false, false)
