"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const thousandHandler_1 = require("./thousandHandler");
const fiveHundred_1 = require("./fiveHundred");
const fiftyHandler_1 = require("./fiftyHandler");
// Create handlers with different note counts
const thousandHandler = new thousandHandler_1.ThousandHandler(2);
const fiveHundredHandler = new fiveHundred_1.FiveHundredHandler(2);
const fiftyHandler = new fiftyHandler_1.FiftyHandler(10);
// Set up the chain
thousandHandler.setNext(fiveHundredHandler);
fiveHundredHandler.setNext(fiftyHandler);
// Test different amounts
const testAmounts = [2000, 1500, 750, 100, 25];
console.log("Testing Chain of Responsibility Pattern");
testAmounts.forEach(amount => {
    console.log(`Testing amount: ${amount}`);
    const result = thousandHandler.handle(amount);
    if (!result) {
        console.log("❌ Transaction failed - Notes not available");
    }
    else {
        console.log("✅ Transaction successful - Notes dispensed");
    }
    console.log(`Remaining notes - 1000: ${thousandHandler.getNotes()}, 500: ${fiveHundredHandler.getNotes()}, 50: ${fiftyHandler.getNotes()}`);
});
