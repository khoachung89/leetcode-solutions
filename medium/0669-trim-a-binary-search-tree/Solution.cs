public class Solution
{
    public TreeNode TrimBST(TreeNode root, int low, int high)
    {
        // 1. Walk down until the root itself lies in [low, high].
        while (root != null && (root.val < low || root.val > high))
            root = root.val < low ? root.right : root.left;
        if (root == null) return null;
        // 2. Left side: everything is <= high already; cut nodes that are < low.
        var node = root;
        while (node != null)
        {
            while (node.left != null && node.left.val < low) node.left = node.left.right;
            node = node.left;
        }
        // 3. Right side: everything is >= low already; cut nodes that are > high.
        node = root;
        while (node != null)
        {
            while (node.right != null && node.right.val > high) node.right = node.right.left;
            node = node.right;
        }
        return root;
    }
}
