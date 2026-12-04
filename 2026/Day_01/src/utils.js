const SAMPLE = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

const ACTUAL = Deno.readTextFileSync("data/input.txt");

const INPUTS = { SAMPLE, ACTUAL };

export const activeInput = INPUTS.ACTUAL;

const getFrequency = (frequencyMap, element) => {
    frequencyMap[element] = frequencyMap[element] + 1 || 1;

    return frequencyMap;
}

export const getFrequencies = (elements) => elements.reduce(getFrequency, {});

export const parseNumbers = (input) => input.split("\n").map(Number);

export const getTopIds = (elements, limit) => elements.map(([id, _frequency]) => Number(id)).slice(0, limit);

export const multiplyAll = (values) => values.reduce((product, value) => product * value, 1);