/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public bool IsCousins(TreeNode root, int x, int y)
    {
        // BFS one level at a time, remembering the parent of each node in the level.
        var level = new List<(TreeNode node, TreeNode parent)>();
        if (root != null) level.Add((root, null));
        while (level.Count > 0)
        {
            var parents = new Dictionary<int, TreeNode>();
            var next = new List<(TreeNode node, TreeNode parent)>();
            foreach (var (node, parent) in level)
            {
                if (node.val == x || node.val == y) parents[node.val] = parent;
                if (node.left != null) next.Add((node.left, node));
                if (node.right != null) next.Add((node.right, node));
            }
            if (parents.Count == 2) return parents[x] != parents[y]; // same depth
            if (parents.Count == 1) return false; // only one of them on this level
            level = next;
        }
        return false;
    }
}
