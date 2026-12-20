public class Solution
{
    public int[] FindFrequentTreeSum(TreeNode root)
    {
        if (root == null) return new int[0];
        // Pre-order list; walking it backwards visits every child before its parent.
        var order = new List<TreeNode>();
        var stack = new Stack<TreeNode>();
        stack.Push(root);
        while (stack.Count > 0)
        {
            var node = stack.Pop();
            order.Add(node);
            if (node.left != null) stack.Push(node.left);
            if (node.right != null) stack.Push(node.right);
        }
        var subtotal = new Dictionary<TreeNode, int>(ReferenceEqualityComparer.Instance); // node -> subtree sum
        var counts = new Dictionary<int, int>(); // sum -> how many subtrees have it
        int best = 0;
        for (int i = order.Count - 1; i >= 0; i--)
        {
            var node = order[i];
            int s = node.val;
            if (node.left != null) s += subtotal[node.left];
            if (node.right != null) s += subtotal[node.right];
            subtotal[node] = s;
            counts.TryGetValue(s, out int c);
            counts[s] = ++c;
            best = Math.Max(best, c);
        }
        return counts.Where(kv => kv.Value == best).Select(kv => kv.Key).ToArray();
    }
}
