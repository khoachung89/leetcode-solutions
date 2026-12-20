/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public TreeNode LowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q)
    {
        var node = root;
        while (node != null)
        {
            if (p.val < node.val && q.val < node.val) node = node.left; // both targets are in the left subtree
            else if (p.val > node.val && q.val > node.val) node = node.right; // both targets are in the right subtree
            else return node; // the targets split here (or one of them is this node)
        }
        return null;
    }
}
