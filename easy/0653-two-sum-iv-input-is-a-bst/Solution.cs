/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public bool FindTarget(TreeNode root, int k)
    {
        // Walk the tree once; for each value check whether its partner k - val was seen.
        // long arithmetic keeps k - val safe from int overflow.
        var seen = new HashSet<long>();
        var stack = new Stack<TreeNode>();
        if (root != null) stack.Push(root);
        while (stack.Count > 0)
        {
            var node = stack.Pop();
            if (seen.Contains((long)k - node.val)) return true;
            seen.Add(node.val);
            if (node.left != null) stack.Push(node.left);
            if (node.right != null) stack.Push(node.right);
        }
        return false;
    }
}
