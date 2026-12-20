public class Solution
{
    public IList<double> AverageOfLevels(TreeNode root)
    {
        var res = new List<double>();
        var level = new List<TreeNode>();
        if (root != null) level.Add(root);
        while (level.Count > 0)
        {
            long sum = 0; // a level of large values can overflow int
            var next = new List<TreeNode>();
            foreach (var node in level)
            {
                sum += node.val;
                if (node.left != null) next.Add(node.left);
                if (node.right != null) next.Add(node.right);
            }
            res.Add((double)sum / level.Count);
            level = next; // move down one level
        }
        return res;
    }
}
