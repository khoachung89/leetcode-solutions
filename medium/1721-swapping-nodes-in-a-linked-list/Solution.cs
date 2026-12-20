/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode SwapNodes(ListNode head, int k)
    {
        var front = head;
        for (int i = 1; i < k; i++) front = front.next; // k-th node from the start
        ListNode back = head, runner = front;
        while (runner.next != null) // runner reaches the tail when back is k-th from the end
        {
            runner = runner.next;
            back = back.next;
        }
        (front.val, back.val) = (back.val, front.val);
        return head;
    }
}
