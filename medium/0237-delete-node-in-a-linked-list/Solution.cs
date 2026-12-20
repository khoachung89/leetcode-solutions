/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public void DeleteNode(ListNode node)
    {
        // We cannot reach the previous node, so become the next node and unlink it instead.
        node.val = node.next.val;
        node.next = node.next.next;
    }
}
