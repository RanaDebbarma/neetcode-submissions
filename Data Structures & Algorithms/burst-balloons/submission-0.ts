class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxCoins(nums: number[]): number {
        const balloons = [1, ...nums, 1];
        const size = balloons.length;
        const memo: number[][] = Array.from({ length: size }, () => Array(size).fill(-1));

        return burst(1, nums.length);

        function burst(left: number, right: number): number {
            if (left > right) return 0;

            const cached = memo[left][right];
            if (cached !== -1) return cached;

            let best = 0;

            for (let k = left; k <= right; k++) {
                const leftCoins = burst(left, k - 1);
                const rightCoins = burst(k + 1, right);
                const lastCoins = balloons[left - 1] * balloons[k] * balloons[right + 1];

                best = Math.max(best, leftCoins + lastCoins + rightCoins);
            }

            memo[left][right] = best;
            return best;
        }
    }
}
