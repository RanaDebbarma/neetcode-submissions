/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    goodNodes(root: TreeNode | null): number {
        if (!root) return 0;

        return dfs(root, -Infinity);

        function dfs(node: TreeNode | null, maxSoFar: number): number {
            if (!node) return 0;

            const nextMax = Math.max(maxSoFar, node.val);
            const next = dfs(node.left, nextMax) + dfs(node.right, nextMax);

            if (maxSoFar <= node.val) {
                return 1 + next;
            } else return next;
        }
    }
}
