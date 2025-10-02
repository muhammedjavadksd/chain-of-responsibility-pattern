interface Handle{
    handle(amount: number): boolean;
    setNext(next: Handle): void;

}