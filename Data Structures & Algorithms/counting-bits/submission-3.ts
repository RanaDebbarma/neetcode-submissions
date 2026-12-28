class Solution {
    /**
     * @param {number} n
     * @return {number[]}
     */
    countBits(n: number): number[] {
        const result = Array(n + 1).fill(0);

        for (let i = 1; i <= n; i++) {
            let ones = 0;
            let curr = i;

            while (curr) {
                curr &= curr - 1;
                ones++;
            }

            result[i] = ones;
        }

        return result;
    }
}
