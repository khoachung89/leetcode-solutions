/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public IList<IList<int>> ZigzagLevelOrder(TreeNode root)
    {
        var result = new List<IList<int>>();
        var level = new List<TreeNode>();
        if (root != null) level.Add(root);
        bool leftToRight = true;
        while (level.Count > 0)
        {
            var values = new List<int>(level.Count);
            var next = new List<TreeNode>();
            foreach (var node in level)
            {
                values.Add(node.val); // always collected left to right
                if (node.left != null) next.Add(node.left);
                if (node.right != null) next.Add(node.right);
            }
            if (!leftToRight) values.Reverse(); // only the output is flipped, never the traversal
            result.Add(values);
            leftToRight = !leftToRight;
            level = next;
        }
        return result;
    }
}
