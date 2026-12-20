/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public bool IsPalindrome(ListNode head)
    {
        // 1. Find the middle: slow moves 1 step, fast moves 2.
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null)
        {
            slow = slow.next;
            fast = fast.next.next;
        }
        // 2. Reverse the second half (starting at slow).
        ListNode tail = Reverse(slow);
        // 3. Compare the first half with the reversed second half.
        bool ok = true;
        for (ListNode l = head, r = tail; r != null; l = l.next, r = r.next)
        {
            if (l.val != r.val) { ok = false; break; }
        }
        // 4. Restore the list so the caller's input is unchanged.
        Reverse(tail);
        return ok;
    }

    private static ListNode Reverse(ListNode node)
    {
        ListNode prev = null;
        while (node != null)
        {
            ListNode nxt = node.next;
            node.next = prev;
            prev = node;
            node = nxt;
        }
        return prev;
    }
}
