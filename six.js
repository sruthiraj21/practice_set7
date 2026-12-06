function passwordStrength(password) {
    let score = 0;

    if (password.length >= 8) {
        score++;
    }

    if (/[a-z]/.test(password)) {
        score++;
    }

    if (/[A-Z]/.test(password)) {
        score++;
    }

    if (/[0-9]/.test(password)) {
        score++;
    }

    if (/[^a-zA-Z0-9]/.test(password)) {
        score++;
    }

    let strength;

    if (score <= 2) {
        strength = 'weak';
    } else if (score <= 4) {
        strength = 'medium';
    } else {
        strength = 'strong';
    }

    return {
        score: score,
        strength: strength
    };
}