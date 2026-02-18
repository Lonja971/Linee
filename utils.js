function getSyllables(word) {
    word = word.toLowerCase();
    let syllables = [];
    let i = 0;

    while (i < word.length) {
        let start = i;

        while (i < word.length && !VOWELS.includes(word[i])) {
            i++;
        }

        if (i < word.length) {
            i++;
        }

        let consonantStart = i;

        while (i < word.length && !VOWELS.includes(word[i])) {
            i++;
        }

        let consonantCount = i - consonantStart;

        if (i >= word.length) {
            syllables.push(word.slice(start));
            break;
        }

        if (consonantCount === 1) {
            i = consonantStart;
        } else if (consonantCount > 1) {
            i = consonantStart + 1;
        }

        syllables.push(word.slice(start, i));
    }

    return syllables;
}