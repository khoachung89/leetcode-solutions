/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public bool EvaluateTree(TreeNode root)
    {
        if (root.left == null) return root.val == 1; // full binary tree: no left child means a leaf
        bool left = EvaluateTree(root.left);
        bool right = EvaluateTree(root.right);
        return root.val == 2 ? left || right : left && right;
    }
}
