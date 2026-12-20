/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    private int total;

    public int FindTilt(TreeNode root)
    {
        total = 0;
        SubtreeSum(root);
        return total;
    }

    // Post-order: both child sums are known before the node's tilt is added.
    private int SubtreeSum(TreeNode node)
    {
        if (node == null) return 0;
        int left = SubtreeSum(node.left);
        int right = SubtreeSum(node.right);
        total += Math.Abs(left - right);
        return left + right + node.val;
    }
}
