import{F as e,K as t,L as n,M as r,N as i,T as a,Z as o,_ as s,b as c,l,s as u,tt as d,y as f}from"./three-vendor-DPNI6Uh0.js";import{n as p,t as m}from"./index-LERvp8M5.js";import{STL3DPrintExporter as h}from"./STL3DPrintExporter-Cgu72xx6.js";var g=class{constructor(e){this.app=e,this.isOpen=!1,this.robotBuilder=new p,this.stlExporter=new h,this.currentConfig={name:`Quantum Cybernetics Bot`,primaryColor:`#00f0ff`,headType:`visor`,rigType:`keyboard`,material:`matte_ceramic`,scale:.3},this.turntableScene=null,this.turntableCamera=null,this.turntableRenderer=null,this.previewRobotMesh=null,this.animFrameId=null,typeof document<`u`&&this.initDOM()}initDOM(){let e=document.getElementById(`customizer-modal`);e&&e.remove();let t=document.createElement(`div`);t.id=`customizer-modal`,t.className=`customizer-backdrop`,t.innerHTML=`
      <div class="customizer-window">
        <div class="customizer-header">
          <div class="customizer-title-group">
            <span class="customizer-icon">⚙️</span>
            <div>
              <div class="customizer-title">3D Robot Builder & Rig Customizer</div>
              <div class="customizer-subtitle">DESIGN & DEPLOY EMBODIED SKILL HUMANOIDS (28-35 CM SCALE)</div>
            </div>
          </div>
          <button class="customizer-close" id="btn-close-customizer">✕</button>
        </div>

        <div class="customizer-body">
          <!-- 3D Turntable Canvas Preview -->
          <div class="turntable-panel">
            <canvas id="turntable-canvas" width="360" height="360"></canvas>
            <div class="turntable-hint">360° AUTO-TURNTABLE • SCALE 1:6 (30 CM)</div>
          </div>

          <!-- Configuration Controls Form -->
          <div class="customizer-controls">
            <div class="cust-group">
              <label class="cust-label">ROBOT SPECIES DESIGNATION</label>
              <input type="text" id="cust-robot-name" class="cust-input" value="Quantum Cybernetics Bot" maxlength="40" />
            </div>

            <div class="cust-group">
              <label class="cust-label">CHASSIS PRIMARY PBR COLOR</label>
              <div class="color-palette" id="cust-color-palette">
                <button class="palette-swatch active" data-color="#00f0ff" style="background: #00f0ff;"></button>
                <button class="palette-swatch" data-color="#c084fc" style="background: #c084fc;"></button>
                <button class="palette-swatch" data-color="#f59e0b" style="background: #f59e0b;"></button>
                <button class="palette-swatch" data-color="#10b981" style="background: #10b981;"></button>
                <button class="palette-swatch" data-color="#f43f5e" style="background: #f43f5e;"></button>
                <button class="palette-swatch" data-color="#38bdf8" style="background: #38bdf8;"></button>
                <button class="palette-swatch" data-color="#ffffff" style="background: #ffffff;"></button>
                <button class="palette-swatch" data-color="#1e293b" style="background: #1e293b;"></button>
              </div>
            </div>

            <div class="cust-group">
              <label class="cust-label">HEAD & SENSOR PROFILE</label>
              <div class="cust-btn-group" id="cust-head-group">
                <button class="cust-btn active" data-head="visor">Cyber Visor</button>
                <button class="cust-btn" data-head="dome">Neural Dome</button>
                <button class="cust-btn" data-head="dual">Dual Optics</button>
              </div>
            </div>

            <div class="cust-group">
              <label class="cust-label">SIGNATURE TOOL RIG ATTACHMENT</label>
              <div class="cust-btn-group" id="cust-rig-group">
                <button class="cust-btn active" data-rig="keyboard">Holo Keyboard</button>
                <button class="cust-btn" data-rig="jetpack">Micro Jetpack</button>
                <button class="cust-btn" data-rig="drone">Scout Drone</button>
                <button class="cust-btn" data-rig="torch">Welding Arc</button>
              </div>
            </div>

            <div class="customizer-actions">
              <button class="btn btn-primary" id="btn-deploy-custom" style="flex: 1.2; justify-content: center;">
                🚀 Deploy to World
              </button>
              <button class="btn" id="btn-stl-custom" style="flex: 1; justify-content: center; background: rgba(16, 185, 129, 0.2); border-color: rgba(16, 185, 129, 0.5); color: #6ee7b7;">
                🖨 3D Print STL
              </button>
            </div>
          </div>
        </div>
      </div>
    `,document.body.appendChild(t),this.bindEvents(t)}bindEvents(e){document.getElementById(`btn-close-customizer`).addEventListener(`click`,()=>this.close()),e.addEventListener(`click`,t=>{t.target===e&&this.close()}),e.querySelectorAll(`.palette-swatch`).forEach(t=>{t.addEventListener(`click`,()=>{e.querySelectorAll(`.palette-swatch`).forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`),this.currentConfig.primaryColor=t.dataset.color,this.rebuildPreviewRobot()})}),e.querySelectorAll(`#cust-head-group .cust-btn`).forEach(t=>{t.addEventListener(`click`,()=>{e.querySelectorAll(`#cust-head-group .cust-btn`).forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`),this.currentConfig.headType=t.dataset.head,this.rebuildPreviewRobot()})}),e.querySelectorAll(`#cust-rig-group .cust-btn`).forEach(t=>{t.addEventListener(`click`,()=>{e.querySelectorAll(`#cust-rig-group .cust-btn`).forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`),this.currentConfig.rigType=t.dataset.rig,this.rebuildPreviewRobot()})}),document.getElementById(`btn-deploy-custom`).addEventListener(`click`,()=>{this.deployToWorld()}),document.getElementById(`btn-stl-custom`).addEventListener(`click`,()=>{if(this.previewRobotMesh){let e=(document.getElementById(`cust-robot-name`)?.value||`custom-robot`).replace(/[^a-zA-Z0-9_-]/g,`_`);this.stlExporter.exportBinarySTL(this.previewRobotMesh,`${e}-28mm.stl`),this.app?.showToast&&this.app.showToast(`EXPORTED PHYSICAL 28MM TABLETOP STL: ${e}.stl`)}})}initTurntableRenderer(){let l=document.getElementById(`turntable-canvas`);if(!l)return;this.turntableScene=new t,this.turntableScene.background=new s(725801),this.turntableCamera=new n(40,1,.05,10),this.turntableCamera.position.set(0,.22,.72),this.turntableCamera.lookAt(0,.16,0);let d=new c(16777215,2.5);d.position.set(2,3,2),this.turntableScene.add(d);let p=new c(3718648,1.8);p.position.set(-2,1,-2),this.turntableScene.add(p);let m=new a(3718648,988970,1);this.turntableScene.add(m);let h=new f(.24,.26,.02,32),g=new e({color:1976635,roughness:.3,metalness:.8}),_=new r(h,g);_.position.y=-.01,this.turntableScene.add(_);let v=new o(.25,.005,8,32);v.rotateX(Math.PI/2);let y=new i({color:61695}),b=new r(v,y);this.turntableScene.add(b),this.turntableRenderer=new u({canvas:l,antialias:!0,alpha:!0}),this.turntableRenderer.setSize(360,360),this.turntableRenderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.rebuildPreviewRobot()}rebuildPreviewRobot(){if(!this.turntableScene)return;this.previewRobotMesh&&=(this.turntableScene.remove(this.previewRobotMesh),null);let e=parseInt(this.currentConfig.primaryColor.replace(`#`,`0x`),16);this.previewRobotMesh=this.robotBuilder.createSkillHumanoid({color:e,eyeColor:65535,scale:.3,detailPreset:`high`});let t=new l().setFromObject(this.previewRobotMesh),n=new d;t.getCenter(n),this.previewRobotMesh.position.set(0,-n.y+.15,0),this.turntableScene.add(this.previewRobotMesh)}animateTurntable(){this.isOpen&&(this.animFrameId=requestAnimationFrame(()=>this.animateTurntable()),this.previewRobotMesh&&(this.previewRobotMesh.rotation.y+=.015),this.turntableRenderer&&this.turntableScene&&this.turntableCamera&&this.turntableRenderer.render(this.turntableScene,this.turntableCamera))}open(){this.isOpen=!0;let e=document.getElementById(`customizer-modal`);e&&e.classList.add(`visible`),this.turntableRenderer||this.initTurntableRenderer(),this.animateTurntable()}close(){this.isOpen=!1;let e=document.getElementById(`customizer-modal`);e&&e.classList.remove(`visible`),this.animFrameId&&=(cancelAnimationFrame(this.animFrameId),null)}deployToWorld(){if(!this.app||!this.app.scene){this.close();return}let e=document.getElementById(`cust-robot-name`),t=m(e?.value||`Custom Companion Robot`),n=parseInt(this.currentConfig.primaryColor.replace(`#`,`0x`),16),r=this.robotBuilder.createSkillHumanoid({color:n,eyeColor:61695,scale:.3}),i=this.app.explorer?.mesh?.position?{x:this.app.explorer.mesh.position.x+.8,y:.05,z:this.app.explorer.mesh.position.z+.8}:{x:-8,y:.05,z:54};r.position.set(i.x,i.y,i.z),this.app.scene.add(r);let a={id:`custom_${Date.now()}`,mesh:r,meta:{name:t,color:this.currentConfig.primaryColor,scale:`30 cm (0.30m)`,zone:`Custom Companion Deployed`,material:`Custom PBR Alloy`,rig:`${this.currentConfig.rigType.toUpperCase()} RIG`,task:`Autonomous planetary exploration and learning alongside Explorer`},isWalking:!0,speed:1};this.app.activeRobots.push(a),this.close(),this.app.showToast&&this.app.showToast(`DEPLOYED NEW HUMANOID: ${t.toUpperCase()} (30 CM)`)}};export{g as RobotCustomizerModal};