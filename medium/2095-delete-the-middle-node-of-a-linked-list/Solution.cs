/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode DeleteMiddle(ListNode head)
    {
        if (head == null || head.next == null) return null;
        // fast starts two steps ahead, so slow stops just before the middle.
        ListNode slow = head, fast = head.next.next;
        while (fast != null && fast.next != null)
        {
            slow = slow.next;
            fast = fast.next.next;
        }
        slow.next = slow.next.next;
        return head;
    }
}
