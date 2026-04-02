const fs = require('fs');
const path = require('path');
require('dotenv').config();

function loadConfig() {
    const configPath = path.join(__dirname, '../config/config.json');
    const fileConfig = JSON.parse(fs.readFileSync(configPath, 'utf8'));

    const envConfig = {
        port: process.env.PORT,
        mode: process.env.MODE,
        trustedOrigins: process.env.TRUSTED_ORIGINS
            ? process.env.TRUSTED_ORIGINS.split(',')
            : undefined,
        rateLimit: {
            read: process.env.RATE_LIMIT_READ,
            write: process.env.RATE_LIMIT_WRITE
        }
    };

    const cliArgs = process.argv.slice(2);
    const cliConfig = {};
    cliArgs.forEach(arg => {
        const [key, value] = arg.replace('--', '').split('=');
        cliConfig[key] = value;
    });

    const finalConfig = {
        port: Number(cliConfig.port || envConfig.port || fileConfig.port),
        mode: cliConfig.mode || envConfig.mode || fileConfig.mode,
        trustedOrigins: cliConfig.trustedOrigins
            ? cliConfig.trustedOrigins.split(',')
            : envConfig.trustedOrigins || fileConfig.trustedOrigins,
        rateLimit: {
            read: Number(cliConfig.read || envConfig.rateLimit.read || fileConfig.rateLimit.read),
            write: Number(cliConfig.write || envConfig.rateLimit.write || fileConfig.rateLimit.write)
        }
    };

    return finalConfig;
}

module.exports = loadConfig;