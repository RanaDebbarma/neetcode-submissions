class Solution {
    /**
     * @param {number} n
     * @return {string[][]}
     */
    solveNQueens(n: number): string[][] {
        const COLS: boolean[] = Array(n).fill(false);

        const d = 2 * n - 1; // diagonals
        const posDiag: boolean[] = Array(d).fill(false); // row + col
        const negDiag: boolean[] = Array(d).fill(false); // row - col + n - 1

        const solutions: string[][] = [];
        const board: string[][] = Array.from({ length: n }, () => Array(n).fill("."));

        placeQueens(0);

        return solutions;

        function placeQueens(row: number) {
            if (row === n) {
                const copy = board.map((r) => r.join(""));
                solutions.push(copy);
                return;
            }

            for (let col = 0; col < n; col++) {
                if (COLS[col] || posDiag[row + col] || negDiag[row - col + n - 1]) continue;

                board[row][col] = "Q";
                COLS[col] = true;
                posDiag[row + col] = true;
                negDiag[row - col + n - 1] = true;

                placeQueens(row + 1);

                board[row][col] = ".";
                COLS[col] = false;
                posDiag[row + col] = false;
                negDiag[row - col + n - 1] = false;
            }
        }
    }
}
