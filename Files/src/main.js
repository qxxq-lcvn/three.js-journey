import { World } from "./World/World";

function main() {
    const container = document.querySelector('#scene-container');

    const World = new World(container);

    world.render();
}

main();