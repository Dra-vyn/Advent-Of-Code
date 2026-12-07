const SAMPLE1 = `obbvb`;
const SAMPLE2 = `roygbv`;
const SAMPLE3 = `vbgyor`;
const SAMPLE4 = `vvvvvv`;
const SAMPLE5 = `rybryb`;
const SAMPLE6 = `vrvbvg`;
const SAMPLE7 = `groovyyoyo`;
const SAMPLE8 = `roygbvroygbvroygbv`;

const ACTUAL = Deno.readTextFileSync("data/input.txt");

const PROGRAMS = { SAMPLE1, SAMPLE2, SAMPLE3, SAMPLE4, SAMPLE5, SAMPLE6, SAMPLE7, SAMPLE8, ACTUAL };

export const activeProgram = PROGRAMS.ACTUAL;

export const WAYPOINTS = `roygbv`;

const getStepsCount = (from, to) => {
    const size = WAYPOINTS.length;

    return to > from ? to - from : size - from + to;
}

export const getTotalDistance = (program) => {
    let current = 0;
    let distance = 0;

    for (const color of program) {
        const next = WAYPOINTS.indexOf(color);

        distance += getStepsCount(current, next);
        current = next;
    }

    return distance;
}