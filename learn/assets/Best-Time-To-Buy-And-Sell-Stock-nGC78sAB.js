var e=`// Problem: Best time to buy and sell stock
// Find the maximum profit from one purchase and one future sale.
//
// Example:
//   [6, 8, 1, 2, 30, 19] → 29
//
// How it works:
// Track the lowest price seen so far. At each day, calculate the profit
// from selling at the current price and update the maximum profit.

export function maxProfit(prices: number[]): number {
  let minPrice = Infinity;
  let maximumProfit = 0;

  for (const price of prices) {
    minPrice = Math.min(minPrice, price);

    const profit = price - minPrice;
    maximumProfit = Math.max(maximumProfit, profit);
  }

  return maximumProfit;
}

export function maxProfitDay(prices: number[]): number {
  let minPrice = Infinity;
  let maximumProfit = 0;
  let sellDay = 0;

  for (let day = 0; day < prices.length; day += 1) {
    minPrice = Math.min(minPrice, prices[day]);

    const profit = prices[day] - minPrice;

    if (profit > maximumProfit) {
      maximumProfit = profit;
      sellDay = day;
    }
  }

  return maximumProfit === 0 ? 0 : sellDay + 1;
}

const prices = [6, 8, 1, 2, 30, 19];

console.log('Input');
console.log(prices);
console.log('Maximum Profit');
console.log(maxProfit(prices)); // 29
console.log('Profit Made On Day');
console.log(maxProfitDay(prices)); // 5
`;export{e as default};
//# sourceMappingURL=Best-Time-To-Buy-And-Sell-Stock-nGC78sAB.js.map