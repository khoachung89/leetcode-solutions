/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public TreeNode SubtreeWithAllDeepest(TreeNode root)
    {
        return Dfs(root).sub;
    }

    // For each subtree return (height, smallest subtree holding all of its deepest nodes).
    private static (int height, TreeNode sub) Dfs(TreeNode node)
    {
        if (node == null) return (0, null);
        var (lh, lsub) = Dfs(node.left);
        var (rh, rsub) = Dfs(node.right);
        if (lh > rh) return (lh + 1, lsub); // every deepest node is on the left
        if (rh > lh) return (rh + 1, rsub);
        return (lh + 1, node); // deepest nodes on both sides: this node joins them
    }
}
