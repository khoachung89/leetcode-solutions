/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public TreeNode RemoveLeafNodes(TreeNode root, int target)
    {
        // A node (already pruned below) that is now a leaf holding target.
        bool Doomed(TreeNode node) => node != null && node.left == null && node.right == null && node.val == target;

        // Reverse of a root-right-left preorder lists every child before its parent,
        // so each node is handled after its subtrees are already pruned.
        var order = new List<TreeNode>();
        var stack = new Stack<TreeNode>();
        if (root != null) stack.Push(root);
        while (stack.Count > 0)
        {
            var node = stack.Pop();
            order.Add(node);
            if (node.left != null) stack.Push(node.left);
            if (node.right != null) stack.Push(node.right);
        }
        for (int i = order.Count - 1; i >= 0; i--)
        {
            var node = order[i];
            if (Doomed(node.left)) node.left = null;
            if (Doomed(node.right)) node.right = null;
        }
        return Doomed(root) ? null : root;
    }
}
