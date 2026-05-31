// A tiny shopping-cart module used to demonstrate unit testing.

/**
 * Calculate the subtotal for a list of line items.
 * @param {Array<{price: number, quantity: number}>} items
 * @returns {number} subtotal (sum of price * quantity)
 */
export function subtotal(items) {
  if (!Array.isArray(items)) {
    throw new TypeError("items must be an array");
  }
  return items.reduce((sum, item) => {
    if (item.price < 0 || item.quantity < 0) {
      throw new RangeError("price and quantity must be non-negative");
    }
    return sum + item.price * item.quantity;
  }, 0);
}

/**
 * Apply a percentage discount to an amount.
 * @param {number} amount
 * @param {number} percent - a value between 0 and 100
 * @returns {number} discounted amount, rounded to 2 decimal places
 */
export function applyDiscount(amount, percent) {
  if (percent < 0 || percent > 100) {
    throw new RangeError("percent must be between 0 and 100");
  }
  const discounted = amount * (1 - percent / 100);
  return Math.round(discounted * 100) / 100;
}
