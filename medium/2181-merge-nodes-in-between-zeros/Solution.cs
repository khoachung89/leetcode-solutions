public class Solution
{
    public ListNode MergeNodes(ListNode head)
    {
        var dummy = new ListNode();
        var tail = dummy;
        int total = 0;
        for (var node = head.next; node != null; node = node.next)
        {
            if (node.val == 0)
            {
                tail.next = new ListNode(total);
                tail = tail.next;
                total = 0;
            }
            else
            {
                total += node.val;
            }
        }
        return dummy.next;
    }
}
