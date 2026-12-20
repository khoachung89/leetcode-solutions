/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public bool CheckTree(TreeNode root)
    {
        // The tree always has exactly a root and its two children.
        return root.val == root.left.val + root.right.val;
    }
}
