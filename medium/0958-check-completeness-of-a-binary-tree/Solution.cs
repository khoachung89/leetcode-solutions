public class Solution
{
    public bool IsCompleteTree(TreeNode root)
    {
        // Level-order walk that also enqueues missing children (null).
        // In a complete tree, once we meet a gap, every later slot is a gap too.
        var queue = new Queue<TreeNode>();
        queue.Enqueue(root);
        bool seenGap = false;
        while (queue.Count > 0)
        {
            var node = queue.Dequeue();
            if (node == null)
            {
                seenGap = true;
                continue;
            }
            if (seenGap) return false;
            queue.Enqueue(node.left);
            queue.Enqueue(node.right);
        }
        return true;
    }
}
