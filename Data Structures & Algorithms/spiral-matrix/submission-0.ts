class Solution {
    /**
     * @param {number[][]} matrix
     * @return {number[]}
     */
    spiralOrder(matrix: number[][]): number[] {
        const m = matrix.length;
        const n = matrix[0].length;
        const path: number[] = [];

        traverse(0, m - 1, 0, n - 1);

        return path;

        function traverse(rMin: number, rMax: number, cMin: number, cMax: number) {
            if (rMin > rMax || cMin > cMax) return;

            // Right
            for (let c = cMin; c <= cMax; c++) {
                path.push(matrix[rMin][c]);
            }
            rMin++;

            // Down
            for (let r = rMin; r <= rMax; r++) {
                path.push(matrix[r][cMax]);
            }
            cMax--;

            // Left
            if (rMin <= rMax) {
                for (let c = cMax; c >= cMin; c--) {
                    path.push(matrix[rMax][c]);
                }
                rMax--;
            }

            // Up
            if (cMin <= cMax) {
                for (let r = rMax; r >= rMin; r--) {
                    path.push(matrix[r][cMin]);
                }
                cMin++;
            }

            traverse(rMin, rMax, cMin, cMax);
        }
    }
}
