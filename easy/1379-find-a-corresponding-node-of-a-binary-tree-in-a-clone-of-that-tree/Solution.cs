/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public TreeNode GetTargetCopy(TreeNode original, TreeNode cloned, TreeNode target)
    {
        // Walk both trees in lockstep; when the original side is target itself (by identity),
        // the cloned side is the answer. Identity, not value, so repeated values are safe.
        var stack = new Stack<(TreeNode a, TreeNode b)>();
        stack.Push((original, cloned));
        while (stack.Count > 0)
        {
            var (a, b) = stack.Pop();
            if (a == null) continue;
            if (ReferenceEquals(a, target)) return b;
            stack.Push((a.right, b.right));
            stack.Push((a.left, b.left));
        }
        return null;
    }
}
