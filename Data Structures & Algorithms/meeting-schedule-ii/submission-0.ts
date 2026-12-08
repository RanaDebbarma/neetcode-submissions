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
     * @returns {number}
     */
    minMeetingRooms(intervals: Interval[]): number {
        if (intervals.length === 0) return 0;

        intervals.sort((a, b) => a.start - b.start);

        const occupiedRooms = new MinPriorityQueue();
        let maxRooms = 0;

        for (const { start, end } of intervals) {
            while (!occupiedRooms.isEmpty() && occupiedRooms.front()! <= start) {
                occupiedRooms.dequeue();
            }

            occupiedRooms.enqueue(end);
            maxRooms = Math.max(maxRooms, occupiedRooms.size());
        }

        return maxRooms;
    }
}
