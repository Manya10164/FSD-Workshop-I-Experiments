
const EventEmitter = require('events');

// Create a custom EventEmitter
const eventEmitter = new EventEmitter();

// Register greet event
eventEmitter.on('greet', (name) => {
    console.log(`Hello, ${name}!`);
});

// Register exit event
eventEmitter.on('exit', (code) => {
    console.log(`Exit event received with code ${code}.`);
});

// Emit custom events
eventEmitter.emit('greet', 'Student');
eventEmitter.emit('exit', 0);

// Simulate button click events
const button = new EventEmitter();

button.on('click', () => {
    console.log('Listener 1: button clicked');
});

button.on('click', () => {
    console.log('Listener 2: update interface');
});

button.emit('click');

// Visualize Node.js event loop
console.log('1. Synchronous start');

process.nextTick(() => {
    console.log('2. process.nextTick callback');
});

setTimeout(() => {
    console.log('3. setTimeout callback');
}, 0);

setImmediate(() => {
    console.log('4. setImmediate callback');
});

console.log('5. Synchronous end');
