/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public void Flatten(TreeNode root)
    {
        var node = root;
        while (node != null)
        {
            if (node.left != null)
            {
                // The rightmost node of the left subtree comes just before node.right in preorder.
                var tail = node.left;
                while (tail.right != null) tail = tail.right;
                tail.right = node.right;
                node.right = node.left;
                node.left = null;
            }
            node = node.right;
        }
    }
}
