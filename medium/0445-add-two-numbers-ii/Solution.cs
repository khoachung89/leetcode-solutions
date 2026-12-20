/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode AddTwoNumbers(ListNode l1, ListNode l2)
    {
        // the most significant digit comes first, so read digits onto stacks
        var s1 = new Stack<int>();
        var s2 = new Stack<int>();
        for (; l1 != null; l1 = l1.next) s1.Push(l1.val);
        for (; l2 != null; l2 = l2.next) s2.Push(l2.val);
        ListNode head = null;
        int carry = 0;
        while (s1.Count > 0 || s2.Count > 0 || carry != 0)
        {
            int total = carry + (s1.Count > 0 ? s1.Pop() : 0) + (s2.Count > 0 ? s2.Pop() : 0);
            carry = total / 10;
            head = new ListNode(total % 10, head); // build the result from its last digit, prepending
        }
        return head;
    }
}
