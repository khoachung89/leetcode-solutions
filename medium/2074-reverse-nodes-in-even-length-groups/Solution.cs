/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode ReverseEvenLengthGroups(ListNode head)
    {
        ListNode prev = head; // the first group (one node) is never reversed
        int size = 2;
        while (prev != null && prev.next != null)
        {
            // count the nodes of this group (the last group may be short)
            int count = 0;
            ListNode node = prev.next;
            while (node != null && count < size)
            {
                count++;
                node = node.next;
            }
            ListNode first = prev.next;
            if (count % 2 == 0)
            {
                // reverse `count` nodes, hooking the last one to the node after the group
                ListNode p = node, c = first;
                for (int i = 0; i < count; i++)
                {
                    ListNode next = c.next;
                    c.next = p;
                    p = c;
                    c = next;
                }
                prev.next = p;
                prev = first; // the old first node is now the group's tail
            }
            else
            {
                for (int i = 0; i < count; i++) prev = prev.next;
            }
            size++;
        }
        return head;
    }
}
