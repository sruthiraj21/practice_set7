function renderTemplate(template, data) {
    return template.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (match, key) => {
        const keys = key.trim().split('.');
        let value = data;

        for (let part of keys) {
            if (value === null || value === undefined) {
                return '';
            }

            value = value[part];
        }

        if (value === undefined || value === null) {
            return '';
        }

        return String(value);
    });
}