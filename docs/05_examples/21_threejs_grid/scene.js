/*
 * Example 21: three.js Grid
 *
 * The grid and checkerboard from the p5.js examples, now in 3D.
 * - Scene, camera, renderer
 * - Boxes in nested loops
 * - Checkerboard with modulo
 * - Sine wave animation
 * - OrbitControls (drag to rotate, scroll to zoom)
 */

import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// Scene, camera, renderer
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x808080);

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(10, 12, 16);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// Lights
scene.add(new THREE.AmbientLight(0xffffff, 0.5));

const light = new THREE.DirectionalLight(0xffffff, 2);
light.position.set(5, 10, 7);
scene.add(light);

// Grid of boxes
const cols = 10;
const rows = 10;
const spacing = 1.2;

const geometry = new THREE.BoxGeometry(1, 1, 1);
const black = new THREE.MeshStandardMaterial({ color: 0x1a1a1a });
const white = new THREE.MeshStandardMaterial({ color: 0xf2f2f2 });

const boxes = [];

for (let i = 0; i < cols; i++) {
  for (let j = 0; j < rows; j++) {
    // Checkerboard: (i + j) is even or odd
    const material = (i + j) % 2 === 0 ? white : black;
    const box = new THREE.Mesh(geometry, material);

    // Center the grid around the origin
    box.position.x = (i - (cols - 1) / 2) * spacing;
    box.position.z = (j - (rows - 1) / 2) * spacing;

    scene.add(box);
    boxes.push(box);
  }
}

// Render loop, time in milliseconds
function animate(time) {
  const t = time * 0.001;

  // Sine wave: each box is offset by its position in the grid
  for (const box of boxes) {
    const offset = (box.position.x + box.position.z) * 0.5;
    box.position.y = Math.sin(t * 2 + offset);
  }

  controls.update();
  renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);

// Keep the canvas the size of the window
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
