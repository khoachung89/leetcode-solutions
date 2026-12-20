public class Solution
{
    public int[] FindMode(TreeNode root)
    {
        // In-order traversal of a BST visits values in sorted order, so equal values
        // come in runs. Track the current run length and the best run length seen.
        var modes = new List<int>();
        int best = 0, run = 0;
        int? prev = null;
        var stack = new Stack<TreeNode>();
        var node = root;
        while (stack.Count > 0 || node != null)
        {
            while (node != null)
            {
                stack.Push(node);
                node = node.left;
            }
            node = stack.Pop();
            run = prev == node.val ? run + 1 : 1;
            prev = node.val;
            if (run > best)
            {
                best = run;
                modes.Clear();
                modes.Add(node.val);
            }
            else if (run == best)
            {
                modes.Add(node.val);
            }
            node = node.right;
        }
        return modes.ToArray();
    }
}
