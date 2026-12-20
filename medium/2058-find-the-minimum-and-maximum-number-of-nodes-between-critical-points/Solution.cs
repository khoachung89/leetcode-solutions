/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public int[] NodesBetweenCriticalPoints(ListNode head)
    {
        int first = -1, last = -1, minGap = int.MaxValue;
        ListNode prev = head;
        ListNode cur = head?.next;
        int index = 1;
        while (cur != null && cur.next != null)
        {
            var nxt = cur.next;
            if ((cur.val > prev.val && cur.val > nxt.val) || (cur.val < prev.val && cur.val < nxt.val))
            {
                if (first == -1) first = index;
                else minGap = Math.Min(minGap, index - last);
                last = index;
            }
            prev = cur;
            cur = nxt;
            index++;
        }
        if (first == last) return new[] { -1, -1 };
        return new[] { minGap, last - first };
    }
}
