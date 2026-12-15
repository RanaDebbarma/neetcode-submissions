class Solution {
    /**
     * @param {number} amount
     * @param {number[]} coins
     * @return {number}
     */
    change(amount: number, coins: number[]): number {
        const memo = Array.from({ length: amount + 1 }, () => Array(coins.length));
        return dfs(amount, 0);

        function dfs(rem: number, idx: number): number {
            if (rem < 0) return 0;
            if (rem === 0) return 1;

            if (memo[rem][idx] !== undefined) return memo[rem][idx];

            let total = 0;
            for (let i = idx; i < coins.length; i++) {
                const coin = coins[i];
                total += dfs(rem - coin, i);
            }

            return (memo[rem][idx] = total);
        }
    }
}
