## Using CDN (Content Delivery Network)
- Resource: https://www.skypack.dev/view/three
- Format:
1. Modules
  ```
  import { [module] } from 'https://cdn.skypack.dev/three@0.132.2';
  ```
2. Plugins
  ```
  import { [plugin] } from 'https://cdn.skypack.dev/three@0.132.2/...';
  ```
- Examples:
```
import { Camera } from 'https://cdn.skypack.dev/three@0.132.2';
import { OrbitControls } from 'https://cdn.skypack.dev/three@0.132.2/examples/jsm/controls/OrbitControls.js';
```


## Using NPM Package
- Steps:
1. Set up project
  ```
  npm init
  ```
2. Install three.js
  ```
  npm install --save three
  ```
3. Import
  ```
  import { Camera } from 'three';
  import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
  ```
