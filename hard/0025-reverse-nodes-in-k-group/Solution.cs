/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode ReverseKGroup(ListNode head, int k)
    {
        var dummy = new ListNode(0, head);
        var groupPrev = dummy; // node just before the current group
        while (true)
        {
            // Find the k-th node of this group; stop if fewer than k remain.
            var kth = groupPrev;
            for (int i = 0; i < k; i++)
            {
                kth = kth.next;
                if (kth == null) return dummy.next;
            }
            var groupNext = kth.next;
            // Reverse the group in place, pointing its first node at groupNext.
            ListNode prev = groupNext, cur = groupPrev.next;
            while (cur != groupNext)
            {
                var next = cur.next;
                cur.next = prev;
                prev = cur;
                cur = next;
            }
            var first = groupPrev.next; // old first node, now the group's tail
            groupPrev.next = kth; // kth is the group's new head
            groupPrev = first;
        }
    }
}
