public class Solution
{
    private static int Gcd(int a, int b)
    {
        while (b != 0) { int t = a % b; a = b; b = t; }
        return a;
    }

    public ListNode InsertGreatestCommonDivisors(ListNode head)
    {
        var node = head;
        while (node != null && node.next != null)
        {
            var nxt = node.next;
            // Splice a new node between the pair, then jump past it.
            node.next = new ListNode(Gcd(node.val, nxt.val), nxt);
            node = nxt;
        }
        return head;
    }
}
