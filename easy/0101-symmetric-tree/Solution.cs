/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public bool IsSymmetric(TreeNode root)
    {
        if (root == null) return true;
        // Pairs of nodes that must mirror each other: outer with outer, inner with inner.
        var stack = new Stack<(TreeNode, TreeNode)>();
        stack.Push((root.left, root.right));
        while (stack.Count > 0)
        {
            var (a, b) = stack.Pop();
            if (a == null && b == null) continue;
            if (a == null || b == null || a.val != b.val) return false;
            stack.Push((a.left, b.right)); // outer pair
            stack.Push((a.right, b.left)); // inner pair
        }
        return true;
    }
}
