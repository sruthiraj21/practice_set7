function slugify(str) {
    return str
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

function maskEmail(email) {
    const parts = email.split('@');

    const username = parts[0];
    const domain = parts[1];

    if (username.length === 1) {
        return '*' + '@' + domain;
    }

    const first = username[0];
    const last = username[username.length - 1];

    const stars = '*'.repeat(username.length - 2);

    return first + stars + last + '@' + domain;
}