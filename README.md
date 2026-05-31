# sample-project

A small example project demonstrating unit testing with Node's built-in test runner — **zero dependencies**.

## Requirements

- [Node.js](https://nodejs.org/) 18 or newer (uses the built-in `node:test` runner and ES modules)

## Project structure

```
.
├── src/
│   └── cart.js          # the code under test
├── test/
│   └── cart.test.js     # the test suite
├── package.json
└── README.md
```

## The module

`src/cart.js` exports two small shopping-cart helpers:

| Function | Description |
| --- | --- |
| `subtotal(items)` | Sums `price × quantity` across line items. Validates input and rejects negative values. |
| `applyDiscount(amount, percent)` | Applies a percentage discount and rounds the result to two decimal places. |

### Example

```js
import { subtotal, applyDiscount } from "./src/cart.js";

const items = [
  { price: 2.5, quantity: 4 },
  { price: 1.0, quantity: 3 },
];

const total = subtotal(items);        // 13
applyDiscount(total, 10);             // 11.7
```

## Running the tests

```bash
npm test
```

This runs `node --test`, which discovers and executes every file under `test/`.
The suite covers the happy path, edge cases (empty cart, 0% discount), and
error handling (invalid types and out-of-range values).
