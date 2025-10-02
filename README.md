# Chain of Responsibility Pattern - ATM Cash Dispenser

A TypeScript implementation of the Chain of Responsibility design pattern that simulates an ATM cash dispenser system. The system handles different currency denominations (₹1000, ₹500, ₹50) in a hierarchical chain.

## 🏗️ Architecture

### Design Pattern: Chain of Responsibility

The Chain of Responsibility pattern allows multiple objects to handle a request without knowing which specific object will process it. Each handler in the chain either processes the request or passes it to the next handler.

### Project Structure

```
├── handler.ts           # Abstract base handler class
├── thousandHandler.ts   # Handles ₹1000 notes
├── fiveHundred.ts      # Handles ₹500 notes
├── fiftyHandler.ts     # Handles ₹50 notes
├── interface.ts        # Handler interface definition
├── client.ts           # Main application and testing
└── README.md           # This file
```

## 🚀 Features

- **Flexible Denomination Handling**: Each handler can process its specific currency denomination
- **Smart Note Dispensing**: Calculates optimal note combinations
- **Inventory Management**: Tracks available notes and prevents overdraft
- **Chain Processing**: Automatically passes remainder to next handler
- **Comprehensive Logging**: Detailed transaction logs for debugging
- **Error Handling**: Graceful handling of insufficient funds and invalid amounts

## 📋 Requirements

- Node.js (v14 or higher)
- TypeScript
- npm or yarn

## 🛠️ Installation & Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd chain-of-responsibility
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Compile TypeScript**

   ```bash
   npm run build
   ```

4. **Run the application**
   ```bash
   npm start
   # or
   node dist/client.js
   ```

## 💡 How It Works

### 1. Handler Chain Setup

```typescript
const thousandHandler = new ThousandHandler(2); // 2 × ₹1000 notes
const fiveHundredHandler = new FiveHundredHandler(2); // 2 × ₹500 notes
const fiftyHandler = new FiftyHandler(10); // 10 × ₹50 notes

// Create the chain
thousandHandler.setNext(fiveHundredHandler);
fiveHundredHandler.setNext(fiftyHandler);
```

### 2. Transaction Processing

When a withdrawal request comes in:

1. **ThousandHandler** processes the amount

   - Calculates how many ₹1000 notes are needed
   - Dispenses available notes
   - Passes remainder to next handler

2. **FiveHundredHandler** processes the remainder

   - Calculates how many ₹500 notes are needed
   - Dispenses available notes
   - Passes remainder to next handler

3. **FiftyHandler** processes the final remainder
   - Calculates how many ₹50 notes are needed
   - Dispenses available notes
   - Returns success/failure

### 3. Example Transaction Flow

**Withdrawal Request: ₹1500**

```
Amount: ₹1500
├── ThousandHandler: Dispenses 1 × ₹1000 (Remainder: ₹500)
├── FiveHundredHandler: Dispenses 1 × ₹500 (Remainder: ₹0)
└── Transaction Complete ✅
```

## 🧪 Testing

The application includes comprehensive test cases:

```typescript
const testAmounts = [2000, 1500, 750, 100, 25];
```

**Test Results:**

- **₹2000**: 2 × ₹1000 notes
- **₹1500**: 1 × ₹1000 + 1 × ₹500 notes
- **₹750**: 1 × ₹500 + 5 × ₹50 notes
- **₹100**: 2 × ₹50 notes
- **₹25**: ❌ Transaction failed (no handler for ₹25)

## 🔧 Configuration

### Adding New Denominations

1. **Create a new handler class:**

   ```typescript
   export class TwentyHandler extends Handler {
     constructor(notes: number) {
       super(notes, 20); // ₹20 denomination
     }
   }
   ```

2. **Add to the chain:**
   ```typescript
   const twentyHandler = new TwentyHandler(5);
   fiftyHandler.setNext(twentyHandler);
   ```

### Modifying Note Inventory

```typescript
// Update available notes
thousandHandler.setNotes(5); // Now has 5 × ₹1000 notes
fiveHundredHandler.setNotes(3); // Now has 3 × ₹500 notes
fiftyHandler.setNotes(20); // Now has 20 × ₹50 notes
```

## 📊 Key Classes

### Handler (Abstract Base Class)

- **Purpose**: Defines the common interface and properties
- **Properties**: `notes`, `denomination`, `next`
- **Methods**: `handle()`, `setNext()`, `setNotes()`, `getNotes()`

### Concrete Handlers

- **ThousandHandler**: Processes ₹1000 notes
- **FiveHundredHandler**: Processes ₹500 notes
- **FiftyHandler**: Processes ₹50 notes

### Interface

```typescript
interface Handle {
  handle(amount: number): boolean;
  setNext(next: Handle): void;
}
```

## 🎯 Benefits of This Implementation

1. **Separation of Concerns**: Each handler focuses on one denomination
2. **Flexibility**: Easy to add/remove denominations
3. **Reusability**: Handler logic is reusable across different contexts
4. **Maintainability**: Clear, well-structured code
5. **Testability**: Each component can be tested independently
6. **Scalability**: Can handle complex currency systems

## 🔍 Design Patterns Used

- **Chain of Responsibility**: Main pattern for request handling
- **Template Method**: Abstract handler defines the algorithm structure
- **Strategy**: Different handlers implement different strategies

## 📝 Sample Output

```
=== Testing Chain of Responsibility Pattern ===

Testing amount: 2000
---
ThousandHandler: Dispensing 2 notes of 1000
✅ Transaction successful - Notes dispensed
Remaining notes - 1000: 0, 500: 2, 50: 10

Testing amount: 1500
---
ThousandHandler: Dispensing 1 notes of 1000
FiveHundredHandler: Dispensing 1 notes of 500
✅ Transaction successful - Notes dispensed
Remaining notes - 1000: 0, 500: 1, 50: 10
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Note**: This is a learning implementation of the Chain of Responsibility pattern. In a real ATM system, additional security, validation, and error handling would be required.
