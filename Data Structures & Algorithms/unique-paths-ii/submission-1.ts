class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    uniquePathsWithObstacles(grid: number[][]): number {
        const ROWS = grid.length;
        const COLS = grid[0].length;
        let reachable = 1;

        const dp = grid[0].map((v) => {
            if (v === 1) reachable = 0;
            return reachable;
        });

        for (let r = 1; r < ROWS; r++) {
            if (grid[r][0] === 1) dp[0] = 0;

            for (let c = 1; c < COLS; c++) {
                if (grid[r][c] === 1) dp[c] = 0;
                else dp[c] += dp[c - 1];
            }
        }

        return dp[COLS - 1];
    }
}
