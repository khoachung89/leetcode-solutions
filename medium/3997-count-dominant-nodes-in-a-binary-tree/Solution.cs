/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    private int count;

    public int CountDominantNodes(TreeNode root)
    {
        count = 0;
        SubtreeMax(root);
        return count;
    }

    // Largest value in the subtree (0 for an empty one; values are at least 1).
    // The tree is complete, so the recursion depth is only about log2(n).
    private int SubtreeMax(TreeNode node)
    {
        if (node == null) return 0;
        int below = Math.Max(SubtreeMax(node.left), SubtreeMax(node.right));
        if (node.val >= below) count++;
        return Math.Max(node.val, below);
    }
}
