import { activeInput, getFrequencies, getTopIds, multiplyAll, parseNumbers } from "./utils.js";

const sortByFrequencyDesc = (frequencies) => Object.entries(frequencies).sort((a, b) => b[1] - a[1]);

const main = () => {
    const ids = parseNumbers(activeInput);
    const frequency = getFrequencies(ids);
    const sortedValues = sortByFrequencyDesc(frequency);
    const topThreeIds = getTopIds(sortedValues, 3)
    const product = multiplyAll(topThreeIds);

    console.log(product);
}

main()