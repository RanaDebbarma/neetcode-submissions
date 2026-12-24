class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    rotate(matrix: number[][]): void {
        const n = matrix.length;

        // transpose
        // c = r + 1 (only process upper triangle)
        for (let r = 0; r < n; r++) {
            for (let c = r + 1; c < n; c++) {
                [matrix[r][c], matrix[c][r]] = [matrix[c][r], matrix[r][c]];
            }
        }

        // flip horizontal
        // n >> 1 (only process half columns)
        for (let r = 0; r < n; r++) {
            for (let c = 0; c < n >> 1; c++) {
                [matrix[r][c], matrix[r][n - 1 - c]] = [matrix[r][n - 1 - c], matrix[r][c]];
            }
        }
    }
}
