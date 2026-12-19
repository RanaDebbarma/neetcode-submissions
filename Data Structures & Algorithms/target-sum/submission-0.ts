class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    findTargetSumWays(nums: number[], target: number): number {
        const n = nums.length;
        const total = nums.reduce((a, b) => a + b, 0);
        const memo: number[][] = Array.from({ length: n }, () => Array(2 * total + 1));

        return dfs(0, 0);

        function dfs(i: number, sum: number): number {
            if (i === n) return sum === target ? 1 : 0;

            // offset to fit in memo index
            const col = sum + total;

            if (memo[i][col] !== undefined) return memo[i][col];

            const add = dfs(i + 1, sum + nums[i]);
            const subtract = dfs(i + 1, sum - nums[i]);

            return (memo[i][col] = add + subtract);
        }
    }
}
