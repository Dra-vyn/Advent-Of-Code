import { activeProgram, getTotalDistance } from "./utils.js";

const main = (program) => {
    const distance = getTotalDistance(program);

    console.log(distance);
}

main(activeProgram)