/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public IList<int> RightSideView(TreeNode root)
    {
        var result = new List<int>();
        var level = new List<TreeNode>();
        if (root != null) level.Add(root);
        while (level.Count > 0)
        {
            result.Add(level[^1].val); // last node of the level is the one seen from the right
            var next = new List<TreeNode>();
            foreach (var node in level)
            {
                if (node.left != null) next.Add(node.left);
                if (node.right != null) next.Add(node.right);
            }
            level = next;
        }
        return result;
    }
}
