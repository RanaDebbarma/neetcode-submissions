class Solution {
    /**
     * @param {number[]} digits
     * @return {number[]}
     */
    plusOne(digits: number[]): number[] {
        return [...(BigInt(digits.join("")) + 1n).toString()].map(Number);
    }
}
