public class Solution
{
    public int MaxLevelSum(TreeNode root)
    {
        long bestSum = long.MinValue;
        int bestLevel = 0, level = 0;
        var queue = new Queue<TreeNode>();
        queue.Enqueue(root);
        while (queue.Count > 0)
        {
            level++;
            long s = 0;
            for (int k = queue.Count; k > 0; k--)
            {
                var node = queue.Dequeue();
                s += node.val;
                if (node.left != null) queue.Enqueue(node.left);
                if (node.right != null) queue.Enqueue(node.right);
            }
            if (s > bestSum) // strict: keep the smallest level on ties
            {
                bestSum = s;
                bestLevel = level;
            }
        }
        return bestLevel;
    }
}
