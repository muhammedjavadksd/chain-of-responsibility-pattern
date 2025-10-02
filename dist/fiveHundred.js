"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FiveHundredHandler = void 0;
const handler_1 = require("./handler");
class FiveHundredHandler extends handler_1.Handler {
    constructor(notes) {
        super(notes, 500);
    }
    handle(amount) {
        if (amount <= 0) {
            return false;
        }
        const notesNeeded = Math.floor(amount / this.denomination);
        const remainder = amount % this.denomination;
        // Check if we have enough notes
        if (notesNeeded > this.notes) {
            console.log(`FiveHundredHandler: Insufficient notes. Need ${notesNeeded}, have ${this.notes}`);
            return false;
        }
        if (remainder === 0) {
            console.log(`FiveHundredHandler: Dispensing ${notesNeeded} notes of ${this.denomination}`);
            this.setNotes(this.notes - notesNeeded);
            return true;
        }
        else {
            // Use available notes and pass remainder to next handler
            const notesToUse = Math.min(notesNeeded, this.notes);
            const amountToPass = amount - (notesToUse * this.denomination);
            if (notesToUse > 0) {
                console.log(`FiveHundredHandler: Dispensing ${notesToUse} notes of ${this.denomination}`);
                this.setNotes(this.notes - notesToUse);
            }
            if (this.next && amountToPass > 0) {
                const result = this.next.handle(amountToPass);
                return result;
            }
            else if (amountToPass === 0) {
                return true;
            }
            else {
                console.log(`FiveHundredHandler: Cannot process remainder ${amountToPass}`);
                return false;
            }
        }
    }
}
exports.FiveHundredHandler = FiveHundredHandler;
