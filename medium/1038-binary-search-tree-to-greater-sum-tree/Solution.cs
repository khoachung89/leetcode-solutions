/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public TreeNode BstToGst(TreeNode root)
    {
        // Reverse in-order (right, node, left) visits values from largest to smallest.
        int running = 0;
        var stack = new Stack<TreeNode>();
        var node = root;
        while (stack.Count > 0 || node != null)
        {
            while (node != null)
            {
                stack.Push(node);
                node = node.right;
            }
            node = stack.Pop();
            running += node.val;
            node.val = running;
            node = node.left;
        }
        return root;
    }
}
