/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode OddEvenList(ListNode head)
    {
        if (head == null) return head;
        ListNode odd = head, even = head.next, evenHead = even;
        while (even != null && even.next != null)
        {
            odd.next = even.next; // next odd-position node
            odd = odd.next;
            even.next = odd.next; // next even-position node
            even = even.next;
        }
        odd.next = evenHead;
        return head;
    }
}
