class Solution {
    /**
     * @param {number} x
     * @param {number} n
     * @return {number}
     */
    myPow(x: number, n: number): number {
        if (n === 0) return 1;
        if (x === 0) return 0;
        if (n < 0) return 1 / this.myPow(x, -n);

        const isOdd = n % 2;
        const halfExp = Math.floor(n / 2);

        if (isOdd) return x * this.myPow(x, halfExp) ** 2;

        return this.myPow(x, halfExp) ** 2;
    }
}
