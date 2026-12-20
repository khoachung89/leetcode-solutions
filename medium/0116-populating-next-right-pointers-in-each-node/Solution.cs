/**
 * LeetCode calls this class Node; here it is TreeLinkNode (tools/cs/Structures.cs):
 * public class TreeLinkNode { public int val; public TreeLinkNode left, right, next; }
 */
public class Solution
{
    public TreeLinkNode Connect(TreeLinkNode root)
    {
        var leftmost = root;
        while (leftmost != null && leftmost.left != null)
        {
            // Walk the current level through next pointers and wire up the level below.
            for (var head = leftmost; head != null; head = head.next)
            {
                head.left.next = head.right;
                if (head.next != null) head.right.next = head.next.left;
            }
            leftmost = leftmost.left;
        }
        return root;
    }
}
