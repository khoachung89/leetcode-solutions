public class Solution
{
    private int moves;

    public int DistributeCoins(TreeNode root)
    {
        moves = 0;
        Excess(root);
        return moves;
    }

    // Coins the subtree has beyond one per node (negative: coins it still needs).
    private int Excess(TreeNode node)
    {
        if (node == null) return 0;
        int left = Excess(node.left);
        int right = Excess(node.right);
        moves += Math.Abs(left) + Math.Abs(right); // each surplus/deficit coin crosses that edge once
        return node.val - 1 + left + right;
    }
}
