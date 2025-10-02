import { ThousandHandler } from "./thousandHandler";
import { FiveHundredHandler } from "./fiveHundred";
import { FiftyHandler } from "./fiftyHandler";

// Create handlers with different note counts
const thousandHandler = new ThousandHandler(2);
const fiveHundredHandler = new FiveHundredHandler(2);
const fiftyHandler = new FiftyHandler(10);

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
    } else {
        console.log("✅ Transaction successful - Notes dispensed");
    }
    
    console.log(`Remaining notes - 1000: ${thousandHandler.getNotes()}, 500: ${fiveHundredHandler.getNotes()}, 50: ${fiftyHandler.getNotes()}`);
});