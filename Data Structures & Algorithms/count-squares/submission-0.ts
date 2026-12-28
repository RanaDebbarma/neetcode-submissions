class CountSquares {
    // x: { y: freq }
    pointsByX = new Map<number, Map<number, number>>();

    // Time: O(1) | Space: O(1)
    add(point: number[]): void {
        if (!point) return;

        const [x, y] = point;

        if (!this.pointsByX.has(x)) {
            this.pointsByX.set(x, new Map());
        }

        const xPos = this.pointsByX.get(x)!;
        xPos.set(y, (xPos.get(y) ?? 0) + 1);
    }

    // Time: O(k) | Space: O(1) auxiliary
    // k = number of distinct Y-coordinates
    count(point: number[]): number {
        if (!point) return 0;

        let squares = 0;

        const [qx, qy] = point;
        const verticalPoints = this.pointsByX.get(qx);
        if (!verticalPoints) return 0;

        for (const [y, freq] of verticalPoints.entries()) {
            const length = Math.abs(qy - y);
            if (length === 0) continue;

            const rightX = qx + length;
            const leftX = qx - length;

            const rightYs = this.pointsByX.get(rightX);
            const leftYs = this.pointsByX.get(leftX);

            // right square
            if (rightYs) {
                squares += freq * (rightYs.get(qy) ?? 0) * (rightYs.get(y) ?? 0);
            }
            // left square
            if (leftYs) {
                squares += freq * (leftYs.get(qy) ?? 0) * (leftYs.get(y) ?? 0);
            }
        }

        return squares;
    }
}
