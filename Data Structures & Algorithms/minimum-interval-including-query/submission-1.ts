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

        intervals.sort((a, b) => a[0] - b[0]);

        // Store queries alongside their original indices.
        const sortedQueries: [number, number][] = queries.map((query, i) => [query, i]);

        sortedQueries.sort((a, b) => a[0] - b[0]);

        // Each entry: [interval length, right endpoint].
        const minHeap = new MinPriorityQueue((entry: [number, number]) => entry[0]);

        let intervalIndex = 0;

        for (const [query, originalIdx] of sortedQueries) {
            // Add all intervals that have started by the current query.
            while (intervalIndex < n && intervals[intervalIndex][0] <= query) {
                const [left, right] = intervals[intervalIndex];
                const length = right - left + 1;

                minHeap.enqueue([length, right]);
                intervalIndex++;
            }

            // Remove intervals that have already expired.
            while (!minHeap.isEmpty() && minHeap.front()![1] < query) {
                minHeap.dequeue();
            }

            // The smallest remaining interval is the optimal answer.
            if (!minHeap.isEmpty()) {
                result[originalIdx] = minHeap.front()![0];
            }
        }

        return result;
    }
}
