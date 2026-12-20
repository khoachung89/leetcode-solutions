/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode GetIntersectionNode(ListNode headA, ListNode headB)
    {
        // Each pointer walks its own list, then the other one. Both travel lenA + lenB nodes,
        // so they reach the shared node together (or both reach null when the lists never meet).
        ListNode a = headA, b = headB;
        while (a != b)
        {
            a = a != null ? a.next : headB;
            b = b != null ? b.next : headA;
        }
        return a;
    }
}
