/**
 * Definition of Interval:
 * class Interval  {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @returns {boolean}
     */
    canAttendMeetings(intervals: Interval[]): boolean {
        if (intervals.length <= 1) return true;

        intervals.sort((a, b) => a.start - b.start);

        let currentEnd = intervals[0].end;

        for (let i = 1; i < intervals.length; i++) {
            if (currentEnd > intervals[i].start) return false;
            currentEnd = intervals[i].end;
        }

        return true;
    }
}
