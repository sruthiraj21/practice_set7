function toTitleCase(str) {
    const smallWords = [
        'a', 'an', 'the', 'and', 'but', 'or',
        'of', 'in', 'on', 'at', 'to', 'for'
    ];

    const words = str.toLowerCase().split(' ');

    return words.map((word, index) => {
        if (index !== 0 && smallWords.includes(word)) {
            return word;
        }

        return word.charAt(0).toUpperCase() + word.slice(1);
    }).join(' ');
}