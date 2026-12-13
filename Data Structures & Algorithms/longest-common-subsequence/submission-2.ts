class Solution {
    /**
     * @param {string} text1
     * @param {string} text2
     * @return {number}
     */
    longestCommonSubsequence(text1: string, text2: string): number {
        const n = text1.length;
        const m = text2.length;

        const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));

        for (let r = 1; r <= n; r++) {
            for (let c = 1; c <= m; c++) {
                // string idx start from 0
                if (text1[r - 1] === text2[c - 1]) {
                    dp[r][c] = 1 + dp[r - 1][c - 1];
                } else {
                    dp[r][c] = Math.max(dp[r - 1][c], dp[r][c - 1]);
                }
            }
        }

        return dp[n][m];
    }
}
