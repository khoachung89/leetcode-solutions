/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode Partition(ListNode head, int x)
    {
        var before = new ListNode(); // nodes with val < x
        var after = new ListNode(); // nodes with val >= x
        var beforeTail = before;
        var afterTail = after;
        for (var node = head; node != null; node = node.next)
        {
            if (node.val < x)
            {
                beforeTail.next = node;
                beforeTail = node;
            }
            else
            {
                afterTail.next = node;
                afterTail = node;
            }
        }
        afterTail.next = null; // the last kept node may still point into the old list
        beforeTail.next = after.next;
        return before.next;
    }
}
