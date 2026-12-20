/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode RotateRight(ListNode head, int k)
    {
        if (head == null || head.next == null) return head;
        // Find the length and the last node.
        int length = 1;
        var tail = head;
        while (tail.next != null)
        {
            tail = tail.next;
            length++;
        }
        k %= length;
        if (k == 0) return head;
        // The new tail is length - k - 1 steps from the head.
        var newTail = head;
        for (int i = 0; i < length - k - 1; i++) newTail = newTail.next;
        var newHead = newTail.next;
        newTail.next = null;
        tail.next = head;
        return newHead;
    }
}
