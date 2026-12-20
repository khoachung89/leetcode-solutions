/**
 * LeetCode calls this class Node; here it is RandomListNode (tools/cs/Structures.cs):
 * public class RandomListNode { public int val; public RandomListNode next, random; }
 */
public class Solution
{
    public RandomListNode CopyRandomList(RandomListNode head)
    {
        if (head == null) return null;
        // 1. Weave: put each copy right after its original (A -> A' -> B -> B' ...).
        for (var node = head; node != null; node = node.next.next)
        {
            var copy = new RandomListNode(node.val);
            copy.next = node.next;
            node.next = copy;
        }
        // 2. The copy of X.random is X.random.next.
        for (var node = head; node != null; node = node.next.next)
        {
            if (node.random != null) node.next.random = node.random.next;
        }
        // 3. Unweave: restore the original list and link the copies together.
        var newHead = head.next;
        for (var node = head; node != null; node = node.next)
        {
            var copy = node.next;
            node.next = copy.next;
            copy.next = copy.next?.next;
        }
        return newHead;
    }
}
