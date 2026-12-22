class Solution {
    /**
     * @param {number} n
     * @return {boolean}
     */
    isHappy(n: number): boolean {
        const seen = new Uint8Array(1000);
        let sum = n;

        while (sum > 1) {
            if (seen[sum]) break;
            seen[sum] = 1;

            let num = sum;
            let newSum = 0;

            while (num > 0) {
                const digit = num % 10;
                num = Math.floor(num / 10);
                newSum += digit * digit;
            }

            sum = newSum;
        }

        return sum === 1;
    }
}
