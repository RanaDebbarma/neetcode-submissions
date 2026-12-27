class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    setZeroes(matrix: number[][]): void {
        const ROWS = matrix.length;
        const COLS = matrix[0].length;

        // preserve orginal state
        const firstRowHasZero = matrix[0].some((val) => val === 0);
        const firstColHasZero = matrix.some((row) => row[0] === 0);

        // use first row and col as markers
        for (let r = 1; r < ROWS; r++) {
            for (let c = 1; c < COLS; c++) {
                if (matrix[r][c] !== 0) continue;
                matrix[r][0] = 0;
                matrix[0][c] = 0;
            }
        }

        // mark rows
        for (let r = 1; r < ROWS; r++) {
            if (matrix[r][0] !== 0) continue;
            matrix[r].fill(0);
        }

        // mark columns
        for (let c = 1; c < COLS; c++) {
            if (matrix[0][c] !== 0) continue;
            for (let r = 0; r < ROWS; r++) {
                matrix[r][c] = 0;
            }
        }

        // handle first row
        if (firstRowHasZero) matrix[0].fill(0);

        // handle first col
        if (firstColHasZero) {
            for (let r = 0; r < ROWS; r++) {
                matrix[r][0] = 0;
            }
        }
    }
}
