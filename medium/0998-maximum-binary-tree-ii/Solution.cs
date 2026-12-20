/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public TreeNode InsertIntoMaxTree(TreeNode root, int val)
    {
        // val is appended at the end of the array, so it can only land on the right spine.
        if (root == null || val > root.val) return new TreeNode(val, root);
        var cur = root;
        while (cur.right != null && cur.right.val > val) cur = cur.right;
        cur.right = new TreeNode(val, cur.right); // the smaller tail hangs to the left of val
        return root;
    }
}
