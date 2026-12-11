const EventEmitter = require("events");

const eventEmitter = new EventEmitter();


eventEmitter.on("userLogin", (email) => {
    console.log(`Event Triggered: ${email} logged in successfully`);
});

module.exports = eventEmitter;
