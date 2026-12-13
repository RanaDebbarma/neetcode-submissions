class Solution {
    /**
     * @param {string} text1
     * @param {string} text2
     * @return {number}
     */
    longestCommonSubsequence(text1: string, text2: string): number {
        // Keep the shorter string in the column dimension.
        if (text1.length < text2.length) {
            [text1, text2] = [text2, text1];
        }

        const n = text1.length;
        const m = text2.length;

        const dp = Array(m + 1).fill(0);

        for (let r = 1; r <= n; r++) {
            let prev = 0; // Previous row's diagonal value.

            for (let c = 1; c <= m; c++) {
                const tmp = dp[c]; // Preserve the value directly above before overwriting.

                if (text1[r - 1] === text2[c - 1]) {
                    dp[c] = 1 + prev; // Matching characters: diagonal + 1.
                } else {
                    dp[c] = Math.max(tmp, dp[c - 1]); // Max of top and left.
                }

                prev = tmp; // Previous top becomes the next cell's diagonal.
            }
        }

        return dp[m];
    }
}
