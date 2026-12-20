/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode MergeKLists(ListNode[] lists)
    {
        if (lists.Length == 0) return null;
        var work = (ListNode[])lists.Clone();
        // Merge neighbours at distance 1, 2, 4, ... until everything is in work[0].
        for (int step = 1; step < work.Length; step *= 2)
        {
            for (int i = 0; i + step < work.Length; i += step * 2)
            {
                work[i] = Merge(work[i], work[i + step]);
            }
        }
        return work[0];
    }

    private static ListNode Merge(ListNode a, ListNode b)
    {
        var dummy = new ListNode();
        var tail = dummy;
        while (a != null && b != null)
        {
            if (a.val <= b.val) { tail.next = a; a = a.next; }
            else { tail.next = b; b = b.next; }
            tail = tail.next;
        }
        tail.next = a ?? b;
        return dummy.next;
    }
}
