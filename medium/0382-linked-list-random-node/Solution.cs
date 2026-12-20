public class Solution
{
    private readonly ListNode head; // keep only the head: O(1) extra memory

    public Solution(ListNode head)
    {
        this.head = head;
    }

    public int GetRandom()
    {
        // Reservoir sampling with a reservoir of one: the k-th node replaces the choice with
        // probability 1/k, which leaves every node chosen with probability 1/n in the end.
        int chosen = 0, k = 0;
        for (var node = head; node != null; node = node.next)
        {
            k++;
            if (Random.Shared.Next(k) == 0) chosen = node.val;
        }
        return chosen;
    }
}
