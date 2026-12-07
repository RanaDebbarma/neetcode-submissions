class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals: number[][]): number[][] {
        if (intervals.length <= 0) return intervals;

        // [start, end]
        intervals.sort((a, b) => a[0] - b[0]);

        const res: number[][] = [intervals[0]];

        for (let i = 1; i < intervals.length; i++) {
            const [start, end] = intervals[i];
            const prev = res[res.length - 1];

            if (start <= prev[1]) {
                prev[1] = Math.max(prev[1], end);
            } else {
                res.push([start, end]);
            }
        }

        return res;
    }
}
