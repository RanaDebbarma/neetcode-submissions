class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let prevCash = 0; // Max cash 2 days ago (dp[i - 2], (no holding) eligible to buy)
        let cash = 0; // Max cash yesterday / today (dp[i - 1] -> dp[i])
        let holding = -Infinity; // Max profit while holding a stock

        for (const price of prices) {
            const yesterdayCash = cash;

            cash = Math.max(cash, holding + price); // Rest or sell
            holding = Math.max(holding, prevCash - price); // Hold or buy using pre-cooldown cash
            prevCash = yesterdayCash; // Shift window forward
        }

        return cash;
    }
}
