class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    swimInWater(grid: number[][]): number {
        const ROWS = grid.length;
        const COLS = grid[0].length;

        const DIRECTIONS = [
            [-1, 0],
            [1, 0],
            [0, -1],
            [0, 1],
        ];

        const minTime = Array.from({ length: ROWS }, () => Array(COLS).fill(Infinity));

        minTime[0][0] = grid[0][0];

        const minHeap = new MinPriorityQueue((entry: [number, [number, number]]) => entry[0]);

        minHeap.enqueue([grid[0][0], [0, 0]]);

        while (!minHeap.isEmpty()) {
            const [time, [r, c]] = minHeap.dequeue()!;

            if (time > minTime[r][c]) continue;

            if (r === ROWS - 1 && c === COLS - 1) return time;

            for (const [dr, dc] of DIRECTIONS) {
                const nr = r + dr;
                const nc = c + dc;

                if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) {
                    continue;
                }

                const nextTime = Math.max(time, grid[nr][nc]);

                if (nextTime < minTime[nr][nc]) {
                    minTime[nr][nc] = nextTime;
                    minHeap.enqueue([nextTime, [nr, nc]]);
                }
            }
        }

        return minTime[ROWS - 1][COLS - 1];
    }
}
