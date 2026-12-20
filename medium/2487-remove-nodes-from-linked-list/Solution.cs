/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode RemoveNodes(ListNode head)
    {
        // Read from the right: a node survives iff it is >= every value after it,
        // i.e. >= the running maximum seen so far in reversed order.
        var rev = Reverse(head);
        var keep = rev;
        var node = rev.next;
        while (node != null)
        {
            if (node.val >= keep.val)
            {
                keep.next = node;
                keep = node;
            }
            node = node.next;
        }
        keep.next = null;
        return Reverse(rev);
    }

    private static ListNode Reverse(ListNode node)
    {
        ListNode prev = null;
        while (node != null)
        {
            var next = node.next;
            node.next = prev;
            prev = node;
            node = next;
        }
        return prev;
    }
}
