class Solution {
    /**
     * @param {number[][]} matrix
     * @return {number}
     */
    longestIncreasingPath(matrix: number[][]): number {
        const ROWS = matrix.length;
        const COLS = matrix[0].length;
        const DIR = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
        ];

        const memo = Array.from({ length: ROWS }, () => Array(COLS));

        let longestPath = 0;

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                longestPath = Math.max(longestPath, dfs(r, c));
            }
        }

        return longestPath;

        function dfs(r: number, c: number): number {
            if (memo[r][c] !== undefined) return memo[r][c];

            let maxPath = 1;

            for (const [dr, dc] of DIR) {
                const nr = r + dr;
                const nc = c + dc;

                if (
                    nr < 0 ||
                    nr >= ROWS ||
                    nc < 0 ||
                    nc >= COLS ||
                    matrix[nr][nc] <= matrix[r][c]
                ) {
                    continue;
                }

                maxPath = Math.max(maxPath, 1 + dfs(nr, nc));
            }

            return (memo[r][c] = maxPath);
        }
    }
}
