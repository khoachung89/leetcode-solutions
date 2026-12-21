public class Solution
{
    public ListNode DoubleIt(ListNode head)
    {
        // A leading digit of 5 or more carries into a new front digit.
        if (head.val >= 5) head = new ListNode(0, head);
        for (var node = head; node != null; node = node.next)
        {
            // The carry into this digit comes only from the next digit being >= 5.
            int carry = node.next != null && node.next.val >= 5 ? 1 : 0;
            node.val = node.val * 2 % 10 + carry;
        }
        return head;
    }
}
