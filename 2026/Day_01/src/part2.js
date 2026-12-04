import { activeInput, getFrequencies, getTopIds, multiplyAll, parseNumbers } from "./utils.js";

const sortByFrequency = (frequencies) => Object.entries(frequencies).sort((a, b) => a[1] - b[1]);

const main = () => {
    const ids = parseNumbers(activeInput);
    const frequencies = getFrequencies(ids);
    const sortedValues = sortByFrequency(frequencies);
    const topThreeIds = getTopIds(sortedValues, 3)
    const product = multiplyAll(topThreeIds);

    console.log(product);
}

main()