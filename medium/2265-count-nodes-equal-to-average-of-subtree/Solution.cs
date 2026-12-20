/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    private int count;

    public int AverageOfSubtree(TreeNode root)
    {
        count = 0;
        Dfs(root);
        return count;
    }

    // Returns (sum of values, number of nodes) of the subtree.
    private (int sum, int size) Dfs(TreeNode node)
    {
        if (node == null) return (0, 0);
        var (ls, lc) = Dfs(node.left);
        var (rs, rc) = Dfs(node.right);
        int s = ls + rs + node.val, c = lc + rc + 1;
        if (s / c == node.val) count++;
        return (s, c);
    }
}
