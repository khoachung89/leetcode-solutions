/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode SortList(ListNode head)
    {
        int n = 0;
        for (var node = head; node != null; node = node.next) n++;
        var dummy = new ListNode(0, head);
        for (int size = 1; size < n; size *= 2)
        {
            // One pass: merge neighbouring sorted runs of length `size`.
            var tail = dummy;
            var cur = dummy.next;
            while (cur != null)
            {
                var left = cur;
                var right = Split(left, size);
                cur = Split(right, size);
                tail = Merge(left, right, tail);
            }
        }
        return dummy.next;
    }

    // Cut the list after `size` nodes and return the head of the rest.
    static ListNode Split(ListNode head, int size)
    {
        for (int i = 1; head != null && i < size; i++) head = head.next;
        if (head == null) return null;
        var rest = head.next;
        head.next = null;
        return rest;
    }

    // Append the merge of sorted lists a and b after tail; return the new tail.
    static ListNode Merge(ListNode a, ListNode b, ListNode tail)
    {
        while (a != null && b != null)
        {
            if (a.val <= b.val) { tail.next = a; a = a.next; }
            else { tail.next = b; b = b.next; }
            tail = tail.next;
        }
        tail.next = a ?? b;
        while (tail.next != null) tail = tail.next;
        return tail;
    }
}
