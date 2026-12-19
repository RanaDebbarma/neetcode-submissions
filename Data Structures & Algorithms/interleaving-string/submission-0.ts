class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @param {string} s3
     * @return {boolean}
     */
    isInterleave(s1: string, s2: string, s3: string): boolean {
        if (s1.length + s2.length !== s3.length) return false;

        const memo: boolean[][] = Array.from({ length: s1.length + 1 }, () => Array(s2.length + 1));

        return dfs(0, 0);

        function dfs(i1: number, i2: number): boolean {
            const i3 = i1 + i2;

            if (i3 === s3.length) return true;

            if (memo[i1][i2] !== undefined) return memo[i1][i2];

            if (i1 < s1.length && s1[i1] === s3[i3]) {
                if (dfs(i1 + 1, i2)) return (memo[i1][i2] = true);
            }
            if (i2 < s2.length && s2[i2] === s3[i3]) {
                if (dfs(i1, i2 + 1)) return (memo[i1][i2] = true);
            }

            return (memo[i1][i2] = false);
        }
    }
}
