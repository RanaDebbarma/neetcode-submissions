class Solution {
    /**
     * @param {number[][]} points
     * @return {number}
     */
    minCostConnectPoints(points: number[][]): number {
        const n = points.length;
        const minDist = Array(n).fill(Infinity);
        const visited = new Array(n).fill(false);
        let totalCost = 0;
        let edgesUsed = 0

        const minHeap = new MinPriorityQueue((entry: number[]) => entry[0]);

        minDist[0] = 0;
        minHeap.enqueue([0, 0]);

        while (edgesUsed < n && !minHeap.isEmpty()) {
            const [w, from] = minHeap.dequeue()!;

            if (visited[from]) continue;

            visited[from] = true;
            totalCost += w;
            edgesUsed++;

            const [xf, yf] = points[from];

            for (let to = 0; to < n; to++) {
                if (visited[to]) continue;

                const [xt, yt] = points[to];
                const dist = Math.abs(xf - xt) + Math.abs(yf - yt);

                if (dist < minDist[to]) {
                    minDist[to] = dist;
                    minHeap.enqueue([dist, to]);
                }
            }
        }

        return totalCost;
    }
}
