/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public void ReorderList(ListNode head)
    {
        if (head == null || head.next == null) return;
        // 1. find the middle: slow stops at the end of the first half
        ListNode slow = head, fast = head;
        while (fast.next != null && fast.next.next != null)
        {
            slow = slow.next;
            fast = fast.next.next;
        }
        // 2. cut off and reverse the second half
        ListNode prev = null, cur = slow.next;
        slow.next = null;
        while (cur != null)
        {
            var next = cur.next;
            cur.next = prev;
            prev = cur;
            cur = next;
        }
        // 3. weave the two halves together
        ListNode first = head, second = prev;
        while (second != null)
        {
            var firstNext = first.next;
            var secondNext = second.next;
            first.next = second;
            second.next = firstNext;
            first = firstNext;
            second = secondNext;
        }
    }
}
