/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public int NumComponents(ListNode head, int[] nums)
    {
        var wanted = new HashSet<int>(nums);
        int count = 0;
        for (var node = head; node != null; node = node.next)
        {
            // A component ends here: this node is wanted and the next one is not.
            if (wanted.Contains(node.val) && (node.next == null || !wanted.Contains(node.next.val))) count++;
        }
        return count;
    }
}
