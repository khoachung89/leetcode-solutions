public class Solution
{
    public TreeNode RecoverFromPreorder(string traversal)
    {
        // stack[d] is the most recent node at depth d on the current root-to-node path.
        var stack = new List<TreeNode>();
        int i = 0, n = traversal.Length;
        while (i < n)
        {
            int depth = 0;
            while (i < n && traversal[i] == '-') { depth++; i++; }
            int val = 0;
            while (i < n && traversal[i] != '-') { val = val * 10 + (traversal[i] - '0'); i++; }
            var node = new TreeNode(val);
            // Drop nodes deeper than the parent of this node.
            while (stack.Count > depth) stack.RemoveAt(stack.Count - 1);
            if (stack.Count > 0)
            {
                var parent = stack[stack.Count - 1];
                if (parent.left == null) parent.left = node;
                else parent.right = node;
            }
            stack.Add(node);
        }
        return stack.Count > 0 ? stack[0] : null;
    }
}
