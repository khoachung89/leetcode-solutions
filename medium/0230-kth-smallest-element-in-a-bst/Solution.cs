/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public int KthSmallest(TreeNode root, int k)
    {
        // Iterative in-order traversal visits BST values in ascending order.
        var stack = new Stack<TreeNode>();
        var node = root;
        while (true)
        {
            while (node != null)
            {
                stack.Push(node);
                node = node.left;
            }
            node = stack.Pop();
            if (--k == 0) return node.val;
            node = node.right;
        }
    }
}
