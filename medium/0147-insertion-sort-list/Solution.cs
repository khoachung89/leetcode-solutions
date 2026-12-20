/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode InsertionSortList(ListNode head)
    {
        var dummy = new ListNode(0, head);
        var last = head; // last node of the sorted prefix
        while (last != null && last.next != null)
        {
            var cur = last.next;
            if (cur.val >= last.val)
            {
                last = cur; // already in place, the sorted prefix just grows
                continue;
            }
            last.next = cur.next; // unlink cur
            var prev = dummy;
            while (prev.next.val <= cur.val) prev = prev.next;
            cur.next = prev.next;
            prev.next = cur;
        }
        return dummy.next;
    }
}
