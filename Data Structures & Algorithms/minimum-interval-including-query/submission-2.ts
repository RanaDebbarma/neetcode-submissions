class Solution {
    /**
     * @param {number[][]} intervals
     * @param {number[]} queries
     * @return {number[]}
     */
    minInterval(intervals: number[][], queries: number[]): number[] {
        const n = intervals.length;
        const m = queries.length;
        const result = Array(m).fill(-1);

        // sort by left value
        const sortedIntervals = [...intervals].sort((a, b) => a[0] - b[0]);
        // [query, originalIdx]
        // sorted by query so we can write answers back to result[idx]
        const sortedQueries = queries.map((q, i) => [q, i]).sort((a, b) => a[0] - b[0]);

        // [interval length, right value], ordered by length
        const minHeap = new MinPriorityQueue((entry: [number, number]) => entry[0]);

        let intervalIdx = 0;
        for (const [query, idx] of sortedQueries) {
            // Add all intervals that have left value <= query
            while (intervalIdx < n && sortedIntervals[intervalIdx][0] <= query) {
                const [left, right] = sortedIntervals[intervalIdx];
                const length = right - left + 1;

                minHeap.enqueue([length, right]);
                intervalIdx++;
            }

            // Lazy deletion: pop only expired intervals at the top (right < query).
            // Deeper expired intervals can stay until they reach the top.
            while (!minHeap.isEmpty() && minHeap.front()![1] < query) {
                minHeap.dequeue();
            }

            // Top of heap is now the smallest valid interval containing query
            if (!minHeap.isEmpty()) {
                result[idx] = minHeap.front()![0];
            }
        }

        return result;
    }
}
