import { activeProgram, getTotalDistance, WAYPOINTS } from "./utils.js";

const getFrequency = (frequencyMap, element) => {
    frequencyMap[element] = frequencyMap[element] + 1 || 1;

    return frequencyMap;
}

export const getFrequencies = (elements) => elements.reduce(getFrequency, {});

const rearrangeForMaxDistance = (frequency) => {
    const [first, ...rest] = WAYPOINTS;
    const waypoints = [first, ...rest.reverse()];

    return waypoints.map((color) => color.repeat(frequency[color])).join("");
}

const main = (program) => {
    const instruction = program.split("");
    const frequency = getFrequencies(instruction);
    const rearrangedProgram = rearrangeForMaxDistance(frequency);

    const distance = getTotalDistance(rearrangedProgram);

    console.log(distance);
}

main(activeProgram);