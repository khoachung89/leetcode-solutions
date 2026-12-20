/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode DeleteDuplicates(ListNode head)
    {
        var node = head;
        while (node != null && node.next != null)
        {
            if (node.next.val == node.val) node.next = node.next.next; // unlink the copy, stay on node
            else node = node.next;
        }
        return head;
    }
}
