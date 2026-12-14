class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        const n = prices.length;

        // dp[i][0]: Maximum profit when NOT holding a stock.
        // dp[i][1]: Maximum profit when HOLDING a stock.

        // Two extra rows handle the i - 2 cooldown transition.
        const dp: number[][] = Array.from({ length: n + 2 }, () => Array(2).fill(0));

        // Holding a stock before processing any prices is impossible.
        dp[0][1] = -Infinity;
        dp[1][1] = -Infinity;

        for (let i = 2; i < n + 2; i++) {
            const price = prices[i - 2];

            // NOT HOLDING: Skip today or sell the stock today.
            dp[i][0] = Math.max(
                dp[i - 1][0], // Skip: retain previous profit.
                dp[i - 1][1] + price, // Sell: collect today's price.
            );

            // HOLDING: Continue holding or buy today.
            dp[i][1] = Math.max(
                dp[i - 1][1], // Skip: retain previous holding state.
                dp[i - 2][0] - price, // Buy: subtract today's price.
            );
        }

        // Finish without holding a stock to maximize realized profit.
        return dp[n + 1][0];
    }
}
