class Solution {
    /**
     * @param {number[]} arr
     * @return {number}
     */
    findLengthOfShortestSubarray(arr: number[]): number {
        const n = arr.length;

        let left = 0;
        while (left + 1 < n && arr[left] <= arr[left + 1]) {
            left++;
        }

        if (left === n - 1) return 0;

        let right = n - 1;
        while (right > 0 && arr[right - 1] <= arr[right]) {
            right--;
        }

        let ans = Math.min(n - left - 1, right);

        let l = 0;
        let r = right;

        while (l <= left && r < n) {
            if (arr[l] <= arr[r]) {
                ans = Math.min(ans, r - l - 1);
                l++;
            } else {
                r++;
            }
        }

        return ans;
    }
}
