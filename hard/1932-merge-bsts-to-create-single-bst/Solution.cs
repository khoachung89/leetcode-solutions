/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 * LeetCode's C# signature takes IList<TreeNode>; the test harness builds a TreeNode[].
 */
public class Solution
{
    public TreeNode CanMerge(TreeNode[] trees)
    {
        var roots = new Dictionary<int, TreeNode>(); // root value -> tree (root values are distinct)
        var leaves = new HashSet<int>(); // every leaf value of every tree
        foreach (var t in trees)
        {
            roots[t.val] = t;
            if (t.left != null) leaves.Add(t.left.val);
            if (t.right != null) leaves.Add(t.right.val);
        }
        // The final root is the only tree whose root value is nobody's leaf.
        TreeNode root = null;
        foreach (var t in trees)
            if (!leaves.Contains(t.val)) { root = t; break; }
        if (root == null) return null;
        roots.Remove(root.val);

        // Walk down with the open interval (lo, hi) every node must fit in; when a leaf
        // matches a waiting tree's root, graft that tree's children onto the leaf.
        var stack = new Stack<(TreeNode node, long lo, long hi)>();
        stack.Push((root, long.MinValue, long.MaxValue));
        while (stack.Count > 0)
        {
            var (node, lo, hi) = stack.Pop();
            if (node.val <= lo || node.val >= hi) return null;
            if (node.left == null && node.right == null && roots.Remove(node.val, out var sub))
            {
                node.left = sub.left;
                node.right = sub.right;
            }
            if (node.left != null) stack.Push((node.left, lo, node.val));
            if (node.right != null) stack.Push((node.right, node.val, hi));
        }
        // Every tree must have been used exactly once.
        return roots.Count == 0 ? root : null;
    }
}
