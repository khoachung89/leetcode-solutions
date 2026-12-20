public class Solution
{
    public int MinDepth(TreeNode root)
    {
        if (root == null) return 0;
        // BFS level by level: the first leaf we meet is the shallowest one.
        var queue = new Queue<TreeNode>();
        queue.Enqueue(root);
        int depth = 1;
        while (queue.Count > 0)
        {
            for (int k = queue.Count; k > 0; k--)
            {
                var node = queue.Dequeue();
                if (node.left == null && node.right == null) return depth;
                if (node.left != null) queue.Enqueue(node.left);
                if (node.right != null) queue.Enqueue(node.right);
            }
            depth++;
        }
        return depth;
    }
}
