public class Solution
{
    public TreeNode SearchBST(TreeNode root, int val)
    {
        var node = root;
        // The BST order tells us which single side can hold val.
        while (node != null && node.val != val) node = val < node.val ? node.left : node.right;
        return node; // the node itself, so its whole subtree comes with it
    }
}
