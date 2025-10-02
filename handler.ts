
export abstract class Handler implements Handle {
    next!: Handle;
    notes: number;
    denomination: number;

    abstract handle(amount: number): boolean;

    constructor(notes: number, denomination: number) {
        this.notes = notes;
        this.denomination = denomination;
    }

    setNext(next: Handle): void {
        this.next = next;
    }

    setNotes(notes: number): void {
        this.notes = notes;
    }

    getNotes(): number {
        return this.notes;
    }

    getDenomination(): number {
        return this.denomination;
    }
}