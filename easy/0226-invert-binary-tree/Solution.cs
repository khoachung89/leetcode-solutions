/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public TreeNode InvertTree(TreeNode root)
    {
        // Swap the children of every node; the order of visits does not matter.
        var stack = new Stack<TreeNode>();
        stack.Push(root);
        while (stack.Count > 0)
        {
            var node = stack.Pop();
            if (node == null) continue;
            (node.left, node.right) = (node.right, node.left);
            stack.Push(node.left);
            stack.Push(node.right);
        }
        return root;
    }
}
