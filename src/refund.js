// Refund rules for a small shop: a refund can never exceed what was paid, and only one refund per order.
export function refund(order, amount) {
  if (!Number.isInteger(amount) || amount <= 0) throw new Error("amount must be a positive whole number of cents");
  if (order.refunded) throw new Error("order already refunded");
  if (amount > order.paid) throw new Error("refund exceeds amount paid");
  return { ...order, refunded: amount, balance: order.paid - amount };
}

// Refunds everything that was paid.
export function fullRefund(order) {
  return refund(order, order.paid);
}
