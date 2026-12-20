/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public int WidthOfBinaryTree(TreeNode root)
    {
        // BFS with heap-style positions: children of position p are 2p and 2p + 1.
        // Positions are re-based on every level (minus the level's first position) so they
        // stay below about twice the width; long keeps 2p + 1 safe when the width nears 2^31.
        long best = 0;
        var level = new List<(TreeNode node, long pos)>();
        if (root != null) level.Add((root, 0));
        while (level.Count > 0)
        {
            long first = level[0].pos;
            best = Math.Max(best, level[^1].pos - first + 1);
            var next = new List<(TreeNode node, long pos)>();
            foreach (var (node, pos) in level)
            {
                long p = pos - first;
                if (node.left != null) next.Add((node.left, 2 * p));
                if (node.right != null) next.Add((node.right, 2 * p + 1));
            }
            level = next;
        }
        return (int)best;
    }
}
