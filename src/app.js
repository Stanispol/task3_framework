const express = require('express');
const loadConfig = require('./configLoader');
const validateConfig = require('./configValidator');
const corsMiddleware = require('./corsMiddleware');
const createRateLimiters = require('./rateLimiter');
const securityHeaders = require('./securityHeaders');
const routes = require('./routes');

const app = express();
app.use(express.json());

let config;

try {
    config = loadConfig();
    console.log("Loaded config:", config);
    validateConfig(config);
} catch (err) {
    console.error("Config error:", err.message);
    process.exit(1);
}

if (config.mode === 'dev') {
    console.log("Running in DEV mode");
} else {
    console.log("Running in PROD mode");
}

app.use(securityHeaders);
app.use(corsMiddleware(config.trustedOrigins));

const { readLimiter, writeLimiter } = createRateLimiters(config);

app.use('/items', readLimiter);
app.use('/items', writeLimiter);

app.use('/', routes);

app.listen(config.port, () => {
    console.log(`Server running on port ${config.port}`);
});