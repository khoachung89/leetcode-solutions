/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public int PairSum(ListNode head)
    {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null)
        {
            slow = slow.next;
            fast = fast.next.next;
        }
        ListNode prev = null;
        while (slow != null)
        {
            var nxt = slow.next;
            slow.next = prev;
            prev = slow;
            slow = nxt;
        }
        int best = 0;
        ListNode a = head, b = prev;
        while (b != null)
        {
            best = Math.Max(best, a.val + b.val);
            a = a.next;
            b = b.next;
        }
        return best;
    }
}
