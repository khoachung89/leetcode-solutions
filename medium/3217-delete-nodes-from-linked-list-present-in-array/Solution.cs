/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public ListNode ModifiedList(int[] nums, ListNode head)
    {
        var remove = new HashSet<int>(nums);
        var dummy = new ListNode(0, head); // a node before the head, so removing the head is not a special case
        var prev = dummy;
        while (prev.next != null)
        {
            if (remove.Contains(prev.next.val))
                prev.next = prev.next.next; // unlink; stay on prev to check the new next node
            else
                prev = prev.next;
        }
        return dummy.next;
    }
}
