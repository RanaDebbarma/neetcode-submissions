class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {number}
     */
    minDistance(word1: string, word2: string): number {
        const len1 = word1.length;
        const len2 = word2.length;
        const memo: number[][] = Array.from({ length: len1 }, () => Array(len2).fill(-1));

        return dfs(0, 0);

        function dfs(i1: number, i2: number): number {
            if (i1 >= len1 || i2 >= len2) return len1 - i1 + len2 - i2;

            const cached = memo[i1][i2];
            if (cached !== -1) return cached;

            if (word1[i1] === word2[i2]) return (memo[i1][i2] = dfs(i1 + 1, i2 + 1));

            const replace = dfs(i1 + 1, i2 + 1);
            const del = dfs(i1 + 1, i2);
            const insert = dfs(i1, i2 + 1);

            return (memo[i1][i2] = 1 + Math.min(replace, del, insert));
        }
    }
}
