/**
 * LeetCode calls this class Node; here it is TreeLinkNode (tools/cs/Structures.cs):
 * public class TreeLinkNode { public int val; public TreeLinkNode left, right, next; }
 */
public class Solution
{
    public TreeLinkNode Connect(TreeLinkNode root)
    {
        var level = root;
        while (level != null)
        {
            // Build the next level as a linked list hanging from a dummy head.
            var dummy = new TreeLinkNode(0);
            var tail = dummy;
            for (var node = level; node != null; node = node.next)
            {
                if (node.left != null) { tail.next = node.left; tail = tail.next; }
                if (node.right != null) { tail.next = node.right; tail = tail.next; }
            }
            level = dummy.next;
        }
        return root;
    }
}
