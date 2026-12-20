/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode MergeInBetween(ListNode list1, int a, int b, ListNode list2)
    {
        // before: the node at index a - 1 (a >= 1, so it exists).
        var before = list1;
        for (int i = 0; i < a - 1; i++) before = before.next;
        // after: the node at index b + 1, the first node we keep after the cut.
        var after = before;
        for (int i = 0; i < b - a + 2; i++) after = after.next;
        before.next = list2;
        var tail = list2;
        while (tail.next != null) tail = tail.next;
        tail.next = after;
        return list1;
    }
}
