class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {number}
     */
    numDistinct(s: string, t: string): number {
        const m = s.length;
        const n = t.length;
        const memo: number[][] = Array.from({ length: m }, () => Array(n));

        return countSubsequences(0, 0);

        function countSubsequences(sIdx: number, tIdx: number): number {
            // success
            if (tIdx === n) return 1;
            // fail + pruning
            if (sIdx === m || m - sIdx < n - tIdx) return 0;

            const cached = memo[sIdx][tIdx];
            if (cached !== undefined) return cached;

            const skipSrc = countSubsequences(sIdx + 1, tIdx);
            const total =
                s[sIdx] === t[tIdx] ? countSubsequences(sIdx + 1, tIdx + 1) + skipSrc : skipSrc;

            return (memo[sIdx][tIdx] = total);
        }
    }
}
