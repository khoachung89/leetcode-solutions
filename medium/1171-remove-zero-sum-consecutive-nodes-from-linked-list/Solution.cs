/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode RemoveZeroSumSublists(ListNode head)
    {
        var dummy = new ListNode(0, head);
        // Pass 1: for each prefix sum, remember the LAST node at which it occurs.
        var last = new Dictionary<int, ListNode>();
        int total = 0;
        for (var node = dummy; node != null; node = node.next)
        {
            total += node.val;
            last[total] = node;
        }
        // Pass 2: from each node jump past everything up to the last node with the same prefix sum;
        // the skipped stretch sums to zero.
        total = 0;
        for (var node = dummy; node != null; node = node.next)
        {
            total += node.val;
            node.next = last[total].next;
        }
        return dummy.next;
    }
}
