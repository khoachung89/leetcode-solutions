/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode SwapPairs(ListNode head)
    {
        var dummy = new ListNode(0, head);
        var prev = dummy;
        while (prev.next != null && prev.next.next != null)
        {
            ListNode first = prev.next, second = prev.next.next;
            // prev -> first -> second -> rest  becomes  prev -> second -> first -> rest
            first.next = second.next;
            second.next = first;
            prev.next = second;
            prev = first; // first is now the tail of the swapped pair
        }
        return dummy.next;
    }
}
