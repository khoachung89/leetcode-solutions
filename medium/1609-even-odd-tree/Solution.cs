/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public bool IsEvenOddTree(TreeNode root)
    {
        var level = new List<TreeNode>();
        if (root != null) level.Add(root);
        int depth = 0;
        while (level.Count > 0)
        {
            bool even = depth % 2 == 0;
            int? prev = null;
            var next = new List<TreeNode>();
            foreach (var node in level)
            {
                int v = node.val;
                // Even depth: odd values, strictly increasing. Odd depth: even values, strictly decreasing.
                if (even)
                {
                    if (v % 2 == 0 || (prev != null && v <= prev)) return false;
                }
                else
                {
                    if (v % 2 == 1 || (prev != null && v >= prev)) return false;
                }
                prev = v;
                if (node.left != null) next.Add(node.left);
                if (node.right != null) next.Add(node.right);
            }
            level = next;
            depth++;
        }
        return true;
    }
}
