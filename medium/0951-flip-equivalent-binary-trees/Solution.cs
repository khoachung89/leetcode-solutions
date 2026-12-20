/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public bool FlipEquiv(TreeNode root1, TreeNode root2)
    {
        // Iterative: each stack entry is a pair of subtrees that must be flip equivalent.
        var stack = new Stack<(TreeNode a, TreeNode b)>();
        stack.Push((root1, root2));
        while (stack.Count > 0)
        {
            var (a, b) = stack.Pop();
            if (a == null && b == null) continue;
            if (a == null || b == null || a.val != b.val) return false;
            // Values are unique, so the left child of a decides which child of b it pairs with.
            int? aLeft = a.left?.val;
            int? bLeft = b.left?.val;
            if (aLeft == bLeft)
            {
                stack.Push((a.left, b.left));
                stack.Push((a.right, b.right));
            }
            else
            {
                stack.Push((a.left, b.right));
                stack.Push((a.right, b.left));
            }
        }
        return true;
    }
}
