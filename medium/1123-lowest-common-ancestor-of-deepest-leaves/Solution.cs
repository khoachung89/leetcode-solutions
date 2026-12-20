/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public TreeNode LcaDeepestLeaves(TreeNode root)
    {
        if (root == null) return null;
        // info[node] = (height of its subtree, LCA of its deepest leaves); a null child has height 0.
        var info = new Dictionary<TreeNode, (int h, TreeNode lca)>();
        (int h, TreeNode lca) Get(TreeNode n) => n == null ? (0, null) : info[n];
        var stack = new Stack<(TreeNode node, bool done)>();
        stack.Push((root, false));
        while (stack.Count > 0)
        {
            var (node, done) = stack.Pop();
            if (node == null) continue;
            if (!done)
            {
                stack.Push((node, true));
                stack.Push((node.left, false));
                stack.Push((node.right, false));
                continue;
            }
            var (lh, lnode) = Get(node.left);
            var (rh, rnode) = Get(node.right);
            if (lh > rh) info[node] = (lh + 1, lnode); // deepest leaves all on the left
            else if (rh > lh) info[node] = (rh + 1, rnode); // deepest leaves all on the right
            else info[node] = (lh + 1, node); // equally deep: this node joins them
        }
        return info[root].lca;
    }
}
