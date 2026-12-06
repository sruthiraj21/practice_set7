function isPalindrome(str) {
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');

    const reversed = cleaned.split('').reverse().join('');

    return cleaned === reversed;
}

function mostFrequentChar(str) {
    const counts = {};
    let maxCount = 0;
    let result = '';

    for (let char of str) {
        if (char === ' ') {
            continue;
        }

        counts[char] = (counts[char] || 0) + 1;

        if (counts[char] > maxCount) {
            maxCount = counts[char];
            result = char;
        }
    }

    return {
        char: result,
        count: maxCount
    };
}