## Scene Components

![Components of 3D App](image.png)

### Description
1. First, there’s the scene, camera, and renderer, which form the basic scaffolding of the application.
2. Next, there’s the HTML `<canvas>` element, where we see the results.
3. Last but not least, there’s a visible object such as a mesh. With the exception of the canvas (which is specific to the browser), an equivalent to each of these components can be found in any 3D graphics system, making the knowledge you’ll gain in these pages highly transferable.

## Three.js App
### 1. Initial Setup
- **Purpose**: create a web page to host the scene.
- **Steps**:
    1. Import Classes
        - Object: BoxBufferGeometry, Mesh, MeshBasicMaterial
        - Camera: PerspectiveCamera
        - Scene: Scene, Color
        - Render: WebGLRenderer
    2. Reference
        - `scene-container` in `index.html`.
        - automatically created `<canvas>`.
        - access container element using `document.querySelector`.
### 2. Create the Scene
- **Purpose**: create a scene to put camera in.
- **Steps**:
    1. Create `Scene` instance
    2. Set scene bg `Color` - [CSS color](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value).
### 3. Create the Camera
- **Purpose**: create a camera to see things with.
- **Steps**: 
    1. Create `PerspectiveCamera` with parameters (fov, aspect, near, far)
    *Note*: 4 parameters create a bounded region of space called __viewing frustum__.
    2. Reposition camera using `Vector3`.
### 4. Create a Visible Object
- **Purpose**: create something we can see.
- **Steps**: 
    1. Create a simple box-shaped `Mesh` with sub-components (geometry & material)
    2. Create a geometry using `BoxBufferGeometry` (width, height, depth)
    3. Create a material using `MeshBasicMaterial`.
    *Note*: As in the real world, we usually need light to see things in our scene.
    4. Create a `Mesh` using geometry and material created
    5. Add mesh to scene using `scene.add(mesh);` or remove using `scene.remove(mesh);`
### 5. Create the Renderer
- **Purpose**: draw scene into `<canvas>` element.
- **Steps**: 
    1. Use `WebGLRenderer` to render
    2. Set renderer's size using `SetSize`
    3. Set renderer's ratio using `SetPixelRatio`
    4. Add `<canvas>` to page using `append`.
### 6. Render the Scene
- **Purpose**: render the scene.
- **Steps**: Create a still picture of the scene using the camera and output that picture into the <canvas> element.
