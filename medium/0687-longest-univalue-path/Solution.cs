public class Solution
{
    private int best;

    public int LongestUnivaluePath(TreeNode root)
    {
        best = 0;
        Arm(root);
        return best;
    }

    // Longest downward same-value path (in edges) that starts at node.
    private int Arm(TreeNode node)
    {
        if (node == null) return 0;
        int left = Arm(node.left), right = Arm(node.right);
        // Keep a child's arm only if the child has the same value.
        left = node.left != null && node.left.val == node.val ? left + 1 : 0;
        right = node.right != null && node.right.val == node.val ? right + 1 : 0;
        best = Math.Max(best, left + right); // path that bends at node
        return Math.Max(left, right); // a parent can extend only one side
    }
}
