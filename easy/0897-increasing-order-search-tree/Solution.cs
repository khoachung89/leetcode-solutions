/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public TreeNode IncreasingBST(TreeNode root)
    {
        var dummy = new TreeNode(0);
        var tail = dummy; // last node placed on the right-leaning chain
        var stack = new Stack<TreeNode>();
        var node = root;
        // Iterative in-order traversal: nodes come out in increasing order.
        while (stack.Count > 0 || node != null)
        {
            while (node != null)
            {
                stack.Push(node);
                node = node.left;
            }
            node = stack.Pop();
            node.left = null; // its left subtree is already on the chain
            tail.right = node;
            tail = node;
            node = node.right;
        }
        return dummy.right;
    }
}
