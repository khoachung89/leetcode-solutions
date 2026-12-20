/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode[] SplitListToParts(ListNode head, int k)
    {
        int length = 0;
        for (var node = head; node != null; node = node.next) length++;
        int size = length / k, extra = length % k; // the first `extra` parts get one more node

        var parts = new ListNode[k];
        var cur = head;
        for (int i = 0; i < k; i++)
        {
            parts[i] = cur;
            int partLen = size + (i < extra ? 1 : 0);
            for (int j = 0; j < partLen - 1; j++) cur = cur.next;
            if (cur != null && partLen > 0)
            {
                var next = cur.next;
                cur.next = null;
                cur = next;
            }
        }
        return parts;
    }
}
