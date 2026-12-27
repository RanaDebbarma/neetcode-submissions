class Solution {
    /**
     * @param {number[][]} matrix
     * @return {number[]}
     */
    spiralOrder(matrix: number[][]): number[] {
        let rMin = 0;
        let rMax = matrix.length - 1;
        let cMin = 0;
        let cMax = matrix[0].length - 1;

        const result: number[] = [];

        while (rMin <= rMax && cMin <= cMax) {
            // Right
            for (let c = cMin; c <= cMax; c++) {
                result.push(matrix[rMin][c]);
            }
            rMin++;

            // Down
            for (let r = rMin; r <= rMax; r++) {
                result.push(matrix[r][cMax]);
            }
            cMax--;

            // Left
            if (rMin <= rMax) {
                for (let c = cMax; c >= cMin; c--) {
                    result.push(matrix[rMax][c]);
                }
                rMax--;
            }

            // Up
            if (cMin <= cMax) {
                for (let r = rMax; r >= rMin; r--) {
                    result.push(matrix[r][cMin]);
                }
                cMin++;
            }
        }

        return result;
    }
}
