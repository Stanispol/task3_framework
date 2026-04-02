function validateConfig(config) {
    if (!config.port || isNaN(config.port)) {
        throw new Error("Invalid port");
    }

    if (!['dev', 'prod'].includes(config.mode)) {
        throw new Error("Mode must be dev or prod");
    }

    if (!Array.isArray(config.trustedOrigins)) {
        throw new Error("trustedOrigins must be an array");
    }

    config.trustedOrigins.forEach(origin => {
        if (!origin.startsWith('http')) {
            throw new Error(`Invalid origin: ${origin}`);
        }
    });

    if (config.rateLimit.read <= 0 || config.rateLimit.write <= 0) {
        throw new Error("Rate limit must be > 0");
    }
}

module.exports = validateConfig;