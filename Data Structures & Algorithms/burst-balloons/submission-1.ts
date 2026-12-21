class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxCoins(nums: number[]): number {
        const balloons = [1, ...nums, 1];
        const size = balloons.length;

        const memo = Array.from({ length: size }, () => Array(size).fill(-1));

        function burst(left: number, right: number): number {
            if (right - left <= 1) return 0;

            const cached = memo[left][right];
            if (cached !== -1) return cached;

            let best = 0;
            for (let k = left + 1; k < right; k++) {
                const popCoins = balloons[left] * balloons[k] * balloons[right];
                const total = burst(left, k) + popCoins + burst(k, right);

                if (total > best) best = total;
            }

            return (memo[left][right] = best);
        }

        return burst(0, size - 1);
    }
}
