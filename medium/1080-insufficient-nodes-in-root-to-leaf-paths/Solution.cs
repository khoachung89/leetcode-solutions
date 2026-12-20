/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    private int limit;

    public TreeNode SufficientSubset(TreeNode root, int limit)
    {
        this.limit = limit;
        return root != null && Keep(root, 0) ? root : null;
    }

    // True when some root-to-leaf path through node reaches the limit.
    private bool Keep(TreeNode node, long above)
    {
        long total = above + node.val;
        if (node.left == null && node.right == null) return total >= limit;
        bool leftOk = node.left != null && Keep(node.left, total);
        bool rightOk = node.right != null && Keep(node.right, total);
        if (!leftOk) node.left = null;
        if (!rightOk) node.right = null;
        return leftOk || rightOk; // a node whose children are all cut is cut too
    }
}
