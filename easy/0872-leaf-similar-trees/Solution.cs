/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public bool LeafSimilar(TreeNode root1, TreeNode root2)
    {
        return Leaves(root1).SequenceEqual(Leaves(root2));
    }

    // Leaf values from left to right (iterative DFS, right child pushed first).
    private static List<int> Leaves(TreeNode root)
    {
        var leaves = new List<int>();
        var stack = new Stack<TreeNode>();
        if (root != null) stack.Push(root);
        while (stack.Count > 0)
        {
            var node = stack.Pop();
            if (node.left == null && node.right == null) leaves.Add(node.val);
            if (node.right != null) stack.Push(node.right);
            if (node.left != null) stack.Push(node.left);
        }
        return leaves;
    }
}
