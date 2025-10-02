"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Handler = void 0;
class Handler {
    constructor(notes, denomination) {
        this.notes = notes;
        this.denomination = denomination;
    }
    setNext(next) {
        this.next = next;
    }
    setNotes(notes) {
        this.notes = notes;
    }
    getNotes() {
        return this.notes;
    }
    getDenomination() {
        return this.denomination;
    }
}
exports.Handler = Handler;
