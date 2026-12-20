public class Solution
{
    public int DeepestLeavesSum(TreeNode root)
    {
        // Level-order traversal; the sum of the last level visited is the answer.
        var level = new List<TreeNode>();
        if (root != null) level.Add(root);
        int total = 0;
        while (level.Count > 0)
        {
            total = 0;
            var next = new List<TreeNode>();
            foreach (var node in level)
            {
                total += node.val;
                if (node.left != null) next.Add(node.left);
                if (node.right != null) next.Add(node.right);
            }
            level = next;
        }
        return total;
    }
}
