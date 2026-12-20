/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode ReverseList(ListNode head)
    {
        ListNode prev = null; // head of the part already reversed
        var cur = head; // first node of the part still to reverse
        while (cur != null)
        {
            var nxt = cur.next; // remember the rest before cutting the link
            cur.next = prev;
            prev = cur;
            cur = nxt;
        }
        return prev;
    }
}
