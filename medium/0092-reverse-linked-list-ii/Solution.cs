/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode ReverseBetween(ListNode head, int left, int right)
    {
        var dummy = new ListNode(0, head);
        var before = dummy;
        for (int k = 1; k < left; k++) before = before.next; // node just before position `left`
        var first = before.next; // will end up last in the reversed part
        // Move the node after `first` to the front of the section, right - left times.
        for (int k = 0; k < right - left; k++)
        {
            var moved = first.next;
            first.next = moved.next;
            moved.next = before.next;
            before.next = moved;
        }
        return dummy.next;
    }
}
