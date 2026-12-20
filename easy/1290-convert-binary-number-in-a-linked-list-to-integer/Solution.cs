/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public int GetDecimalValue(ListNode head)
    {
        int value = 0;
        for (var node = head; node != null; node = node.next)
            value = value * 2 + node.val; // shift left and append the next bit
        return value;
    }
}
