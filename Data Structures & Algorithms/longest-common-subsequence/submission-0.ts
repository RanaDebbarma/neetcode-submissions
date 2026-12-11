class Solution {
    /**
     * @param {string} text1
     * @param {string} text2
     * @return {number}
     */
    longestCommonSubsequence(text1: string, text2: string): number {
        const n = text1.length;
        const m = text2.length;

        const memo = Array.from({ length: n }, () => Array(m).fill(-1));

        return dfs(0, 0);

        function dfs(s1: number, s2: number): number {
            if (s1 >= n || s2 >= m) return 0;

            if (memo[s1][s2] !== -1) return memo[s1][s2];

            if (text1[s1] === text2[s2]) {
                return (memo[s1][s2] = 1 + dfs(s1 + 1, s2 + 1));
            }

            return (memo[s1][s2] = Math.max(dfs(s1 + 1, s2), dfs(s1, s2 + 1)));
        }
    }
}
