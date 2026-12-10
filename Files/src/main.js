import {
    BoxBufferGeometry,
    Color,
    Mesh,
    MeshBasicMaterial,
    PerspectiveCamera, 
    Scene,
    WebGLRenderer,
} from 'three';

// Reference
const container = document.querySelector('#scene-container');

// Scene
const scene = new Scene();

// Background
scene.background = new Color('lightpink');

// Camera
const fov = 35;
const aspect = container.clientWidth / container.clientHeight;
const near = 0.1;       // near clipping plane
const far = 100;        // far clipping plane

const camera = new PerspectiveCamera(fov, aspect, near, far);

// Initial object created at (0, 0, 0)
// Camera position
camera.position.set(0, 0, 10);

// Object
const geometry = new BoxBufferGeometry(2, 2, 2);    // Geometry
const material = new MeshBasicMaterial();           // Basic material
const cube = new Mesh(geometry, material);

// Add mesh to scene
scene.add(cube);

// Renderer
const renderer = new WebGLRenderer();

renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(window.devicePixelRatio);

container.append(renderer.domElement);      // Add element to page
renderer.render(scene, camera);             // Render scene