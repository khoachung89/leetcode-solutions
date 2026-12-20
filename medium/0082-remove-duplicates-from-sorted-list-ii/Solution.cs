/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode DeleteDuplicates(ListNode head)
    {
        var dummy = new ListNode(0, head);
        var prev = dummy; // last node known to be kept
        while (prev.next != null)
        {
            var node = prev.next;
            if (node.next != null && node.next.val == node.val)
            {
                // skip the whole run of this value
                int value = node.val;
                while (node != null && node.val == value) node = node.next;
                prev.next = node;
            }
            else
            {
                prev = node;
            }
        }
        return dummy.next;
    }
}
