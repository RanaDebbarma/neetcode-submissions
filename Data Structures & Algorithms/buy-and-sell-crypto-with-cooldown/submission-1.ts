class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        const n = prices.length;

        const memo = Array.from({ length: n }, () => Array(2));

        return dfs(0, false);

        function dfs(i: number, holding: boolean): number {
            if (i >= n) return 0;

            const bIdx = Number(holding);

            if (memo[i][bIdx] !== undefined) return memo[i][bIdx];

            const price = prices[i];

            // sell / skip
            if (holding) {
                return (memo[i][bIdx] = Math.max(dfs(i + 2, false) + price, dfs(i + 1, holding)));
            }

            // buy / skip
            return (memo[i][bIdx] = Math.max(dfs(i + 1, true) - price, dfs(i + 1, holding)));
        }
    }
}
