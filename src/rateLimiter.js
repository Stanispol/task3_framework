const rateLimit = require('express-rate-limit');

function createRateLimiters(config) {
    const readLimiter = rateLimit({
        windowMs: 60 * 1000,
        max: config.rateLimit.read,
        message: "Too many read requests"
    });

    const writeLimiter = rateLimit({
        windowMs: 60 * 1000,
        max: config.rateLimit.write,
        message: "Too many write requests"
    });

    return { readLimiter, writeLimiter };
}

module.exports = createRateLimiters;