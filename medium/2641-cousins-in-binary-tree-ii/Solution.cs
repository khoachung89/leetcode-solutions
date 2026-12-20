/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public TreeNode ReplaceValueInTree(TreeNode root)
    {
        if (root == null) return root;
        root.val = 0; // the root has no cousins
        var level = new List<TreeNode> { root };
        while (level.Count > 0)
        {
            // Sum of the whole next level (still the original values). Fits in int: at most 1e5 * 1e4.
            int nextSum = 0;
            foreach (var node in level)
            {
                if (node.left != null) nextSum += node.left.val;
                if (node.right != null) nextSum += node.right.val;
            }
            var nextLevel = new List<TreeNode>();
            foreach (var node in level)
            {
                int siblings = (node.left?.val ?? 0) + (node.right?.val ?? 0);
                foreach (var c in new[] { node.left, node.right })
                {
                    if (c == null) continue;
                    c.val = nextSum - siblings; // everything on that level except this family
                    nextLevel.Add(c);
                }
            }
            level = nextLevel;
        }
        return root;
    }
}
