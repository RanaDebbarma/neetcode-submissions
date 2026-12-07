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
        let minPrice = Array(n).fill(Infinity);
        minPrice[src] = 0;

        const maxFlights = k + 1;

        for (let i = 0; i < maxFlights; i++) {
            const tmp = [...minPrice];

            for (const [from, to, price] of flights) {
                if (minPrice[from] === Infinity) continue;
                tmp[to] = Math.min(tmp[to], minPrice[from] + price);
            }

            minPrice = tmp;
        }

        return minPrice[dst] === Infinity ? -1 : minPrice[dst];
    }
}
