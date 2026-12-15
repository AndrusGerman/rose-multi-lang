import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { buildFlower, randomSource, TOTAL } from './flower.ts'
import type { Entry } from './languages.ts'
import vertexShader from './words.vert?raw'
import fragmentShader from './words.frag?raw'

function renderText(entries: Entry[]) {
  const canvas = document.createElement('canvas')
  const columns = 8, w = 512, h = 76
  canvas.width = columns*w
  canvas.height = Math.ceil(entries.length/columns)*h
  const ctx = canvas.getContext('2d')!
  const rects: number[][] = []
  ctx.fillStyle = '#fff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = 'bold 42px "Times New Roman", serif'
  entries.forEach(({message}, i) => {
    ctx.direction = /^[\u0590-\u08ff]/.test(message) ? 'rtl' : 'ltr'
    const x = (i%columns+.5)*w, y = (Math.floor(i/columns)+.5)*h
    const width = Math.min(494, ctx.measureText(message).width+10)
    ctx.fillText(message,x,y+2,width-10)
    rects.push([(x-width/2)/canvas.width,1-(y+32)/canvas.height,width/canvas.width,64/canvas.height])
  })
  const map = new THREE.CanvasTexture(canvas)
  map.anisotropy = 2
  return {map, rects}
}

// The lights follow the same opening curve as their host petals.
function glints(data: Record<string,number[]>, clock: {value:number}, zoom: {value:number}) {
  const dust = new THREE.BufferGeometry()
  const random = randomSource(231)
  const open=[], bud=[], info=[]
  for(let i=0; i<TOTAL*3; i+=3){
    const edge=data.tint[i+1]>.46
    if(random()>(edge ? .94 : .30)) continue
    const distance=.01+.19*random()**5
    for(let j=i;j<i+3;j++) {
      const d = distance*(random()-.5)
      open.push(data.openD[j]+d)
      bud.push(data.budD[j]+d)
    }
    info.push(random(), data.motion[i+2], data.motion[i])
  }
  dust.setAttribute('position',new THREE.Float32BufferAttribute(open,3))
  dust.setAttribute('bud',new THREE.Float32BufferAttribute(bud,3))
  dust.setAttribute('info',new THREE.Float32BufferAttribute(info,3))
  const light = new THREE.ShaderMaterial({
    uniforms: {clock,zoom},
    transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:`
      attribute vec3 bud, info;
      uniform float clock, zoom;
      varying vec4 tint;
      void main(){
        float roll = smoothstep(.49+.084*(1.-info.y),.924-.11*info.y,clock);
        if(info.y<0.) roll=smoothstep(.38,.78,clock);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(mix(bud,position,roll),1.);
        gl_PointSize=1.6+2.6*info.x+pow(info.x,18.)*20.;
        tint=vec4(info.y<0.?vec3(.42,1.,.71):vec3(1.,.61,.73),
          smoothstep(.18,.28,clock-info.z)*(1.-smoothstep(1.,3.,zoom)));
      }`,
    fragmentShader:`
      varying vec4 tint;
      void main(){
        float r=length(gl_PointCoord-.5)*2.;
        float alpha=pow(max(0.,1.-r),3.)*.65+.56*(1.-smoothstep(.02,.18,r));
        gl_FragColor=vec4(tint.rgb,alpha*tint.a);
      }`
  })
  const points = new THREE.Points(dust,light)
  points.renderOrder=1
  return points
}

export function createScene(canvas: HTMLCanvasElement, phrases: Entry[]) {
  const renderer = new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'})
  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-4,4,3,-3,.01,120)
  camera.position.set(0,0,14)
  const controls = new OrbitControls(camera, canvas)
  controls.enableDamping = true
  controls.dampingFactor = .105
  controls.rotateSpeed = .72
  controls.zoomToCursor = true
  controls.minZoom = .52
  controls.maxZoom = 55
  controls.zoomSpeed = 1.22
  controls.screenSpacePanning = true
  controls.autoRotateSpeed = .36
  const geometry = new THREE.InstancedBufferGeometry()
  const quad = new THREE.PlaneGeometry(1,1)
  geometry.setIndex(quad.index)
  geometry.setAttribute('position', quad.attributes.position)
  geometry.setAttribute('uv', quad.attributes.uv)
  const data = buildFlower()
  for (const [key, array] of Object.entries(data)) {
    geometry.setAttribute(key, new THREE.InstancedBufferAttribute(new Float32Array(array),3))
  }
  geometry.instanceCount = TOTAL
  const uniforms = {
    atlas: { value: null as THREE.CanvasTexture | null },
    time: {value:0}, zoom: {value:1}, atlasAspect: {value:1}
  }

  function setText(entries: Entry[]) {
    const {map, rects} = renderText(entries)
    uniforms.atlas.value?.dispose()
    uniforms.atlas.value = map
    uniforms.atlasAspect.value = map.image.width/map.image.height
    const random = randomSource(511)
    const attr = new Float32Array(TOTAL * 4)
    const indices = entries.map((_,i)=>i)
    for (let i=0; i<TOTAL; i++) {
      const j = i%entries.length
      const k = j+Math.floor(random()*(indices.length-j))
      ;[indices[j],indices[k]] = [indices[k],indices[j]]
      attr.set(rects[indices[j]],4*i)
    }
    const existing = geometry.getAttribute('rect')
    if (existing) {
      existing.array.set(attr)
      existing.needsUpdate = true
    } else geometry.setAttribute('rect', new THREE.InstancedBufferAttribute(attr,4))
  }
  setText(phrases)
  const material = new THREE.ShaderMaterial({
    uniforms, vertexShader, fragmentShader, side:THREE.DoubleSide,
    transparent:true, forceSinglePass:true, depthWrite:true
  })
  const flower = new THREE.Mesh(geometry,material)
  flower.frustumCulled = false
  scene.add(flower,glints(data,uniforms.time,uniforms.zoom))

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight
    const mobile = w/h < .93
    const aspect = w/h
    const height = Math.max(mobile ? 7.9 : 6.68, (mobile ? 4.95 : 6.65)/aspect)
    camera.top = height/2
    camera.bottom = -height/2
    camera.right = height/2 * aspect
    camera.left = -camera.right
    camera.setViewOffset(w,h, mobile ? w*.023 : -w*.067, mobile ? -h*.02 : h*.012, w,h)
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(2, Math.max(1, Math.min(2300/w, 1700/h, devicePixelRatio*1.45))))
    renderer.setSize(w,h,false)
  }
  resize()
  window.addEventListener('resize',resize)
  const frame = (progress: number, orbit: boolean, dt: number) => {
    controls.autoRotate = orbit
    controls.update(dt)
    uniforms.time.value = progress
    uniforms.zoom.value = camera.zoom
    renderer.render(scene,camera)
  }
  // Match the start of each phrase's fade-in in words.vert.
  const births = data.motion.filter((_,i)=>i%3===0).map(t => (t-.098)/.95).sort((a,b)=>a-b)
  function visibleCount(progress:number) {
    let start=0,end=births.length
    while (start<end) {
      const mid=(start+end)>>>1
      if (births[mid]<=progress) start=mid+1
      else end=mid
    }
    return start
  }
  return {frame, controls, setText, camera, visibleCount}
}
