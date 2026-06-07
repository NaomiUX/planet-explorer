import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

const mouse = {

  x: 0,

  y: 0

}
const raycaster = new THREE.Raycaster()
let hoveredMarker = null

const infoPanel = document.querySelector('#info-panel')
const infoTitle = document.querySelector('#info-title')
const infoDescription = document.querySelector('#info-description')

window.addEventListener('mousemove', (event) => {

  mouse.x = (event.clientX / window.innerWidth) * 2 - 1

  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1

  raycaster.setFromCamera(mouse, camera)

  const intersects = raycaster.intersectObjects(markers, true)

  if (intersects.length > 0) {

    hoveredMarker = intersects[0].object

    document.body.style.cursor = 'pointer'

  } else {

    hoveredMarker = null

    document.body.style.cursor = 'default'

  }

})
window.addEventListener('click', () => {

  if (!hoveredMarker) return

  infoTitle.textContent = hoveredMarker.userData.title

  infoDescription.textContent = hoveredMarker.userData.description

  infoPanel.classList.remove('hidden')

})
const scene = new THREE.Scene()

scene.background = new THREE.Color('#020617')

const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
)

camera.position.z = 8

const renderer = new THREE.WebGLRenderer({
  antialias: true
})

renderer.setSize(
  window.innerWidth,
  window.innerHeight
)

document.body.appendChild(
  renderer.domElement
)
const controls = new OrbitControls(camera, renderer.domElement)

controls.enableDamping = true

controls.dampingFactor = 0.05

controls.enablePan = false

controls.minDistance = 4

controls.maxDistance = 18

const ambientLight =
  new THREE.AmbientLight('#ffffff', 1)

scene.add(ambientLight)
const sunLight = new THREE.DirectionalLight('#ffffff', 2.5)

sunLight.position.set(5, 3, 5)

scene.add(sunLight)

const planet = new THREE.Mesh(
  new THREE.SphereGeometry(2, 64, 64),

  new THREE.MeshStandardMaterial({

  color: '#2563eb',

  emissive: '#0f172a',

  roughness: 0.45,

  metalness: 0.05

})
)

scene.add(planet)
const markers = []

function createMarker(x, y, z, color, title, description) {
  const marker = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 16, 16),
    new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.5
    })
  )

  marker.position.set(x, y, z)

  marker.userData = {
    title,
    description,
    baseScale: 1
  }

  planet.add(marker)
  markers.push(marker)
}
createMarker(
  0,
  2.05,
  0,
  '#22c55e',
  'Forest Dome',
  'Eine grüne Biosphäre mit generativem Wachstum und dynamischer Atmosphäre.'
)

createMarker(
  1.5,
  1,
  1,
  '#f97316',
  'Lava Ridge',
  'Ein aktiver Vulkansektor mit leuchtenden Energieflüssen und Hitzezonen.'
)

createMarker(
  -1.3,
  0.8,
  1.2,
  '#a855f7',
  'Crystal Field',
  'Ein kristallines Gebiet mit reflektierenden Partikeln und pulsierenden Lichtpunkten.'
)

createMarker(
  1.2,
  -1.2,
  1,
  '#06b6d4',
  'Ocean Sector',
  'Ein blauer Ozeanbereich mit generativen Strömungen und atmosphärischen Wellen.'
)
const atmosphere = new THREE.Mesh(
  new THREE.SphereGeometry(2.15, 64, 64),
  new THREE.MeshBasicMaterial({
    color: '#60a5fa',
    transparent: true,
    opacity: 0.18,
    side: THREE.BackSide
  })
)

scene.add(atmosphere)
const ring = new THREE.Mesh(
  new THREE.RingGeometry(2.6, 3.4, 128),
  new THREE.MeshBasicMaterial({
    color: '#93c5fd',
    transparent: true,
    opacity: 0.25,
    side: THREE.DoubleSide
  })
)

ring.rotation.x = Math.PI / 2.4
ring.rotation.z = 0.4

scene.add(ring)
const orbitParticles = []
const particleMaterial = new THREE.MeshBasicMaterial({
  color: '#bfdbfe'
})

for (let i = 0; i < 80; i++) {
  const particle = new THREE.Mesh(
    new THREE.SphereGeometry(0.025, 8, 8),
    particleMaterial
  )

  const angle = Math.random() * Math.PI * 2
  const radius = 2.8 + Math.random() * 0.8

  particle.userData = {
    angle,
    radius,
    speed: 0.003 + Math.random() * 0.004
  }

  scene.add(particle)
  orbitParticles.push(particle)
}
const starGeometry =
  new THREE.BufferGeometry()

const starCount = 3000

const positions =
  new Float32Array(starCount * 3)

for(let i = 0; i < starCount; i++) {

  positions[i * 3] =
    (Math.random() - 0.5) * 200

  positions[i * 3 + 1] =
    (Math.random() - 0.5) * 200

  positions[i * 3 + 2] =
    (Math.random() - 0.5) * 200
}

starGeometry.setAttribute(
  'position',
  new THREE.BufferAttribute(
    positions,
    3
  )
)

const stars = new THREE.Points(
  starGeometry,

  new THREE.PointsMaterial({
    color: '#ffffff',
    size: 0.15
  })
)

scene.add(stars)

function animate() {

  requestAnimationFrame(animate)

 planet.rotation.y += 0.003
 atmosphere.rotation.y += 0.0015

atmosphere.scale.setScalar(1 + Math.sin(Date.now() * 0.001) * 0.015)

planet.rotation.x +=

  mouse.y * 0.0005

planet.rotation.z +=

  mouse.x * 0.0005
stars.rotation.y += 0.0004

stars.rotation.x += mouse.y * 0.0001

stars.rotation.z += mouse.x * 0.0001

ring.rotation.z += 0.0015

orbitParticles.forEach((particle) => {
  particle.userData.angle += particle.userData.speed

  particle.position.x =
    Math.cos(particle.userData.angle) * particle.userData.radius

  particle.position.z =
    Math.sin(particle.userData.angle) * particle.userData.radius

  particle.position.y =
    Math.sin(particle.userData.angle * 2) * 0.25
})
markers.forEach((marker) => {

  const targetScale = marker === hoveredMarker ? 1.8 : 1

  marker.scale.x += (targetScale - marker.scale.x) * 0.15

  marker.scale.y += (targetScale - marker.scale.y) * 0.15

  marker.scale.z += (targetScale - marker.scale.z) * 0.15

  marker.material.emissiveIntensity =

    marker === hoveredMarker ? 1.2 : 0.5

})
  controls.update()
  renderer.render(
    scene,
    camera
  )
}

animate()