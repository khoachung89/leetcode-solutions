/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public TreeNode PruneTree(TreeNode root)
    {
        // Post-order: prune the children first, then decide about this node.
        if (root == null) return null;
        root.left = PruneTree(root.left);
        root.right = PruneTree(root.right);
        if (root.val == 0 && root.left == null && root.right == null) return null; // no 1 below
        return root;
    }
}
