class Solution {
    /**
     * @param {string} text1
     * @param {string} text2
     * @return {number}
     */
    longestCommonSubsequence(text1: string, text2: string): number {
        const n = text1.length;
        const m = text2.length;

        let prev = Array(m + 1).fill(0);
        let curr = Array(m + 1).fill(0);

        for (let r = 1; r <= n; r++) {
            for (let c = 1; c <= m; c++) {
                if (text1[r - 1] === text2[c - 1]) {
                    curr[c] = 1 + prev[c - 1];
                } else {
                    curr[c] = Math.max(curr[c - 1], prev[c]);
                }
            }

            [prev, curr] = [curr, prev];
            curr.fill(0);
        }

        return prev[m];
    }
}
