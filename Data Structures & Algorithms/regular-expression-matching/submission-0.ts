class Solution {
    /**
     * @param {string} s
     * @param {string} p
     * @return {boolean}
     */
    isMatch(s: string, p: string): boolean {
        const memo: boolean[][] = Array.from({ length: s.length + 1 }, () => Array(p.length + 1));

        function dfs(i: number, j: number): boolean {
            const cached = memo[i][j];
            if (cached !== undefined) return cached;

            if (j >= p.length) return (memo[i][j] = i >= s.length);

            const hasStar = j + 1 < p.length && p[j + 1] === "*";
            const match = i < s.length && (s[i] === p[j] || p[j] === ".");

            let res: boolean;
            if (hasStar) {
                // skip or consume when match
                res = dfs(i, j + 2) || (match && dfs(i + 1, j));
            } else {
                res = match && dfs(i + 1, j + 1);
            }

            memo[i][j] = res;
            return res;
        }

        return dfs(0, 0);
    }
}
