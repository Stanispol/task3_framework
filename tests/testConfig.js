const loadConfig = require('../src/configLoader');

const config = loadConfig();

console.log("Loaded config:", config);

if (!config.port) {
    console.error("Test failed: port not set");
} else {
    console.log("Test passed: port loaded");
}