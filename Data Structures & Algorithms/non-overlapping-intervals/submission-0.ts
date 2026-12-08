class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number}
     */
    eraseOverlapIntervals(intervals: number[][]): number {
        intervals.sort((a, b) => a[0] - b[0]);

        let prevEnd = -Infinity;
        let overlaps = 0;

        for (const [start, end] of intervals) {
            if (start < prevEnd) {
                overlaps++;
                prevEnd = Math.min(prevEnd, end);
            } else {
                prevEnd = end;
            }
        }

        return overlaps;
    }
}
