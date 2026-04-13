
// if else question
// // Question: Write a function calculateShipping(total, isMember) based on these rules:
// If isMember is true, shipping is Free.
// If total is over $100, shipping is Free.
// If total is between $50 and $100, shipping is $5.
// Otherwise, shipping is $10.
// The Goal: Use "Guard Clauses" to return the result as quickly as possible.
// // The Logic: Order your if/else statements correctly so the "Free" conditions are checked first.

function calculateShipping(total, isMember) {
  if (isMember) return 0;
  if (total > 100) return 0;
  if (total >= 50) return 5;
  return 10;
}
console.log(calculateShipping)