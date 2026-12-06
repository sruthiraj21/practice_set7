function rleEncode(str) {
    if (str === '') {
        return '';
    }

    let result = '';
    let count = 1;

    for (let i = 0; i < str.length; i++) {
        if (str[i] === str[i + 1]) {
            count++;
        } else {
            result += str[i] + count;
            count = 1;
        }
    }

    return result;
}

function rleDecode(str) {
    let result = '';

    const matches = str.match(/(.)(\d+)/g);

    if (!matches) {
        return '';
    }

    for (let item of matches) {
        const char = item.match(/./)[0];
        const count = Number(item.slice(1));

        result += char.repeat(count);
    }

    return result;
}