class Solution {
    /**
     * @param {number[][]} points
     * @return {number}
     */
    minCostConnectPoints(points: number[][]): number {
        const n = points.length;
        const minDist = Array(n).fill(Infinity);
        const visited = new Uint8Array(n);
        let totalCost = 0;

        minDist[0] = 0;

        for (let step = 0; step < n; step++) {
            let from = -1;

            for (let i = 0; i < n; i++) {
                if (!visited[i] && (from === -1 || minDist[i] < minDist[from])) {
                    from = i;
                }
            }

            visited[from] = 1;
            totalCost += minDist[from];

            const [xf, yf] = points[from];

            for (let to = 0; to < n; to++) {
                if (visited[to]) continue;

                const [xt, yt] = points[to];
                const dist = Math.abs(xf - xt) + Math.abs(yf - yt);

                if (dist < minDist[to]) minDist[to] = dist;
            }
        }

        return totalCost;
    }
}
