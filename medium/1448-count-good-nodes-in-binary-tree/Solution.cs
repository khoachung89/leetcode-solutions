/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public int GoodNodes(TreeNode root)
    {
        // Each entry: a node and the largest value on the path from the root down to its parent.
        int count = 0;
        var stack = new Stack<(TreeNode node, long best)>();
        if (root != null) stack.Push((root, long.MinValue));
        while (stack.Count > 0)
        {
            var (node, best) = stack.Pop();
            if (node.val >= best)
            {
                count++;
                best = node.val;
            }
            if (node.left != null) stack.Push((node.left, best));
            if (node.right != null) stack.Push((node.right, best));
        }
        return count;
    }
}
