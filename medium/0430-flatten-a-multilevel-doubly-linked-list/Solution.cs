/**
 * LeetCode calls this class Node; here it is MultilevelNode (tools/cs/Structures.cs):
 * public class MultilevelNode { public int val; public MultilevelNode prev, next, child; }
 */
public class Solution
{
    public MultilevelNode Flatten(MultilevelNode head)
    {
        // deeper children are met (and spliced) as the walk reaches them
        for (var node = head; node != null; node = node.next)
        {
            if (node.child == null) continue;
            var child = node.child;
            var tail = child;
            while (tail.next != null) tail = tail.next; // the last node of the child's level
            // Splice the child's level between node and node.next.
            tail.next = node.next;
            if (node.next != null) node.next.prev = tail;
            node.next = child;
            child.prev = node;
            node.child = null;
        }
        return head;
    }
}
