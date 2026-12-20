/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public int MaxSumBST(TreeNode root)
    {
        // info[node] = (isBst, min, max, sum) of the subtree rooted at node.
        // An empty subtree is a BST with min = +inf and max = -inf (as long), so any parent fits.
        var empty = (isBst: true, min: long.MaxValue, max: long.MinValue, sum: 0L);
        var info = new Dictionary<TreeNode, (bool isBst, long min, long max, long sum)>();
        (bool isBst, long min, long max, long sum) Get(TreeNode n) => n == null ? empty : info[n];
        long best = 0; // the empty tree counts, so the answer is never negative
        var stack = new Stack<(TreeNode node, bool childrenDone)>();
        stack.Push((root, false));
        while (stack.Count > 0)
        {
            var (node, childrenDone) = stack.Pop();
            if (node == null) continue;
            if (!childrenDone)
            {
                // Post-order without recursion: revisit the node after both children.
                stack.Push((node, true));
                stack.Push((node.right, false));
                stack.Push((node.left, false));
                continue;
            }
            var l = Get(node.left);
            var r = Get(node.right);
            if (l.isBst && r.isBst && l.max < node.val && node.val < r.min)
            {
                long s = l.sum + node.val + r.sum;
                best = Math.Max(best, s);
                info[node] = (true, Math.Min(l.min, node.val), Math.Max(r.max, node.val), s);
            }
            else
            {
                info[node] = (false, 0, 0, 0);
            }
        }
        return (int)best;
    }
}
