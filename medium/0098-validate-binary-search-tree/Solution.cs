/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public bool IsValidBST(TreeNode root)
    {
        // Each entry: a node and the open interval (lo, hi) its value must lie in.
        // long bounds, so int.MinValue / int.MaxValue node values are still strictly inside.
        var stack = new Stack<(TreeNode node, long lo, long hi)>();
        stack.Push((root, long.MinValue, long.MaxValue));
        while (stack.Count > 0)
        {
            var (node, lo, hi) = stack.Pop();
            if (node == null) continue;
            if (node.val <= lo || node.val >= hi) return false;
            stack.Push((node.left, lo, node.val)); // left side: smaller than node
            stack.Push((node.right, node.val, hi)); // right side: larger than node
        }
        return true;
    }
}
