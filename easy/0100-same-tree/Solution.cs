/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public bool IsSameTree(TreeNode p, TreeNode q)
    {
        var stack = new Stack<(TreeNode, TreeNode)>(); // pairs of nodes in the same position
        stack.Push((p, q));
        while (stack.Count > 0)
        {
            var (a, b) = stack.Pop();
            if (a == null && b == null) continue;
            if (a == null || b == null || a.val != b.val) return false;
            stack.Push((a.left, b.left));
            stack.Push((a.right, b.right));
        }
        return true;
    }
}
