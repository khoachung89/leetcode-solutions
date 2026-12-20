/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public IList<IList<int>> LevelOrderBottom(TreeNode root)
    {
        var result = new List<IList<int>>();
        var level = new List<TreeNode>();
        if (root != null) level.Add(root);
        while (level.Count > 0)
        {
            var values = new List<int>(level.Count);
            var next = new List<TreeNode>();
            foreach (var node in level)
            {
                values.Add(node.val);
                if (node.left != null) next.Add(node.left);
                if (node.right != null) next.Add(node.right);
            }
            result.Add(values);
            level = next;
        }
        result.Reverse(); // top-down levels, then flip once: O(number of levels)
        return result;
    }
}
