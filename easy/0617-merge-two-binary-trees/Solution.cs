/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public TreeNode MergeTrees(TreeNode root1, TreeNode root2)
    {
        // Where only one tree has a node, reuse that whole subtree as is.
        if (root1 == null) return root2;
        if (root2 == null) return root1;
        var node = new TreeNode(root1.val + root2.val);
        node.left = MergeTrees(root1.left, root2.left);
        node.right = MergeTrees(root1.right, root2.right);
        return node;
    }
}
