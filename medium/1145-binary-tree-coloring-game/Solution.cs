/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    // Sizes of the left and right subtrees of the node holding x.
    private int left, right, target;

    public bool BtreeGameWinningMove(TreeNode root, int n, int x)
    {
        target = x;
        Count(root);
        int parentSide = n - left - right - 1;
        // Blue takes the neighbour of x that opens the largest region;
        // blue wins if that region holds more than half of all nodes.
        return Math.Max(Math.Max(left, right), parentSide) * 2 > n;
    }

    private int Count(TreeNode node)
    {
        if (node == null) return 0;
        int l = Count(node.left);
        int r = Count(node.right);
        if (node.val == target)
        {
            left = l;
            right = r;
        }
        return l + r + 1;
    }
}
