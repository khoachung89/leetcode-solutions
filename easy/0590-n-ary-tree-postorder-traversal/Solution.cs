/**
 * LeetCode calls this class Node; here it is NaryNode (tools/cs/Structures.cs):
 * public class NaryNode { public int val; public IList<NaryNode> children; }
 */
public class Solution
{
    public IList<int> Postorder(NaryNode root)
    {
        // Build "node, then children right to left" (a mirrored preorder) and reverse it:
        // that is exactly "children left to right, then node", the postorder.
        var result = new List<int>();
        var stack = new Stack<NaryNode>();
        if (root != null) stack.Push(root);
        while (stack.Count > 0)
        {
            var node = stack.Pop();
            result.Add(node.val);
            if (node.children != null)
                foreach (var child in node.children) stack.Push(child); // the rightmost child is popped first
        }
        result.Reverse();
        return result;
    }
}
