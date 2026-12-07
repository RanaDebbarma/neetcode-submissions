class Solution {
    /**
     * @param {number} n
     * @param {number[][]} flights
     * @param {number} src
     * @param {number} dst
     * @param {number} k
     * @return {number}
     */
    findCheapestPrice(n: number, flights: number[][], src: number, dst: number, k: number) {
        const adj: [number, number][][] = Array.from({ length: n }, () => []);

        for (const [from, to, price] of flights) {
            adj[from].push([to, price]);
        }

        const maxFlights = k + 1;
        const minPrice = Array.from({ length: n }, () => Array(maxFlights + 1).fill(Infinity));
        minPrice[src][0] = 0;

        const minHeap = new MinPriorityQueue((state: [number, number, number]) => state[1]);
        minHeap.enqueue([src, 0, 0]);

        while (!minHeap.isEmpty()) {
            const [node, totalPrice, flightsUsed] = minHeap.dequeue()!;

            if (totalPrice > minPrice[node][flightsUsed]) continue;

            if (node === dst) return totalPrice;

            if (flightsUsed === maxFlights) continue;

            const nextFlightsUsed = flightsUsed + 1;

            for (const [neighbor, flightPrice] of adj[node]) {
                const nextPrice = totalPrice + flightPrice;

                if (nextPrice < minPrice[neighbor][nextFlightsUsed]) {
                    minPrice[neighbor][nextFlightsUsed] = nextPrice;

                    minHeap.enqueue([neighbor, nextPrice, nextFlightsUsed]);
                }
            }
        }

        return -1;
    }
}
