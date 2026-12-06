function parseQueryString(qs) {
    const result = {};

    if (qs.startsWith('?')) {
        qs = qs.slice(1);
    }

    if (qs === '') {
        return result;
    }

    const pairs = qs.split('&');

    for (let pair of pairs) {
        const parts = pair.split('=');

        const key = decodeURIComponent(parts[0].replace(/\+/g, ' '));
        const value = decodeURIComponent((parts[1] || '').replace(/\+/g, ' '));

        if (Object.hasOwn(result, key)) {
            if (Array.isArray(result[key])) {
                result[key].push(value);
            } else {
                result[key] = [result[key], value];
            }
        } else {
            result[key] = value;
        }
    }

    return result;
}

function buildQueryString(params) {
    const result = [];

    for (let key in params) {
        const value = params[key];

        if (value === undefined) {
            continue;
        }

        if (Array.isArray(value)) {
            for (let item of value) {
                result.push(
                    encodeURIComponent(key) + '=' + encodeURIComponent(item)
                );
            }
        } else {
            result.push(
                encodeURIComponent(key) + '=' + encodeURIComponent(value)
            );
        }
    }

    return result.join('&');
}