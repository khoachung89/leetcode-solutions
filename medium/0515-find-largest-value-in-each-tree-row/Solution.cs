public class Solution
{
    public IList<int> LargestValues(TreeNode root)
    {
        var result = new List<int>();
        var level = new List<TreeNode>();
        if (root != null) level.Add(root);
        while (level.Count > 0)
        {
            // One whole row at a time: record its maximum, then build the next row.
            int best = int.MinValue;
            var next = new List<TreeNode>();
            foreach (var node in level)
            {
                best = Math.Max(best, node.val);
                if (node.left != null) next.Add(node.left);
                if (node.right != null) next.Add(node.right);
            }
            result.Add(best);
            level = next;
        }
        return result;
    }
}
