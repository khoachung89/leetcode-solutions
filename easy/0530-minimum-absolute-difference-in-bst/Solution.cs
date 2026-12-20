/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public int GetMinimumDifference(TreeNode root)
    {
        // In-order traversal of a BST visits values in sorted order,
        // so the closest pair is always two consecutive visited values.
        int best = int.MaxValue;
        int? prev = null;
        var stack = new Stack<TreeNode>();
        TreeNode node = root;
        while (stack.Count > 0 || node != null)
        {
            while (node != null)
            {
                stack.Push(node);
                node = node.left;
            }
            node = stack.Pop();
            if (prev.HasValue) best = Math.Min(best, node.val - prev.Value);
            prev = node.val;
            node = node.right;
        }
        return best;
    }
}
