public class Solution
{
    public int FindBottomLeftValue(TreeNode root)
    {
        // BFS that enqueues the right child before the left one: within every level
        // nodes come out right to left, so the very last node dequeued is the
        // leftmost node of the deepest level.
        var queue = new Queue<TreeNode>();
        queue.Enqueue(root);
        var node = root;
        while (queue.Count > 0)
        {
            node = queue.Dequeue();
            if (node.right != null) queue.Enqueue(node.right);
            if (node.left != null) queue.Enqueue(node.left);
        }
        return node.val;
    }
}
