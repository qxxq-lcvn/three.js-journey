## The World Interface
1. Create an instance of the World app
2. Render the scene

## The World Class
- **Code**:
    ```
    class World {
        constructor(container) {}

        render() {}
    }

    export { World };
    ```
- **Structure**: src/World/World.js

## main.js Setup
1. Create `main` function
```
import { World } from "./World/World";

function main() {

}

main();
```
2. Set up `World` app
    - Container reference
    - World instance
    - Render scene

## World App Implementation
1. Create the scene
2. Create a camera
3. Create the cube & add to scene
4. Create the renderer
5. Set the size of the scene
6. Render the scene
