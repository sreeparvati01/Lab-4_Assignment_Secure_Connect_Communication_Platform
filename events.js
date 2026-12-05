const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

// Listen for user login event
eventEmitter.on("userLogin", (email) => {
    console.log(`Event Triggered: ${email} logged in successfully`);
});

module.exports = eventEmitter;