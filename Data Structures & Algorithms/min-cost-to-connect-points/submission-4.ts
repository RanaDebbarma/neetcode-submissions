class Solution {
    /**
     * @param {number[][]} points
     * @return {number}
     */

    // Kruskal's method
    minCostConnectPoints(points: number[][]): number {
        const n = points.length;
        let totalCost = 0;

        type Edge = {
            from: number;
            to: number;
            weight: number;
        };

        const edges: Edge[] = [];

        // Time: O(V²)
        for (let from = 0; from < n; from++) {
            const [x1, y1] = points[from];

            // Start at from + 1 to avoid duplicate edges.
            for (let to = from + 1; to < n; to++) {
                const [x2, y2] = points[to];

                const weight = Math.abs(x1 - x2) + Math.abs(y1 - y2);

                edges.push({ from, to, weight });
            }
        }

        // Process cheapest edges first.
        // Time: O(E log E) = O(V² log V)
        edges.sort((a, b) => a.weight - b.weight);

        const dsu = new DSU(Array.from({ length: n }, (_, i) => i));
        let edgesUsed = 0;

        // Greedily select edges that don't create cycles.
        // Time: O(E * α(V))
        for (const { from, to, weight } of edges) {
            // Union returns false if both vertices are already connected.
            if (dsu.union(from, to)) {
                totalCost += weight;
                edgesUsed++;
            }

            // An MST with V vertices contains exactly V - 1 edges.
            if (edgesUsed === n - 1) break;
        }

        return totalCost;
    }
}

// generic dsu
class DSU<T> {
    private parent = new Map<T, T>();
    private size = new Map<T, number>();

    constructor(nodes: Iterable<T>) {
        for (const node of nodes) {
            this.parent.set(node, node);
            this.size.set(node, 1);
        }
    }

    find(n: T): T {
        const parent = this.parent.get(n)!;

        if (parent === n) return n;

        // Path compression: flatten the tree during traversal.
        const root = this.find(parent);
        this.parent.set(n, root);

        return root;
    }

    union(n1: T, n2: T): boolean {
        let root1 = this.find(n1);
        let root2 = this.find(n2);

        if (root1 === root2) return false;

        const size1 = this.size.get(root1)!;
        const size2 = this.size.get(root2)!;

        // Union by size: attach smaller tree under larger tree.
        if (size1 < size2) {
            [root1, root2] = [root2, root1];
        }

        this.parent.set(root2, root1);
        this.size.set(root1, size1 + size2);

        return true;
    }
}
