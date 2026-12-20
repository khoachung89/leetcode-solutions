/**
 * LeetCode calls this class Node; here it is NaryNode (tools/cs/Structures.cs):
 * public class NaryNode { public int val; public IList<NaryNode> children; }
 */
public class Solution
{
    public IList<int> Preorder(NaryNode root)
    {
        var result = new List<int>();
        var stack = new Stack<NaryNode>();
        if (root != null) stack.Push(root);
        while (stack.Count > 0)
        {
            var node = stack.Pop();
            result.Add(node.val);
            // Push the children right to left so the leftmost child is popped (visited) first.
            if (node.children != null)
                for (int i = node.children.Count - 1; i >= 0; i--) stack.Push(node.children[i]);
        }
        return result;
    }
}
