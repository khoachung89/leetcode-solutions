public class Solution
{
    public int FindDuplicate(int[] nums)
    {
        // Treat i -> nums[i] as a linked list starting at index 0. The duplicate value
        // is the node with two incoming edges, i.e. the entrance of the cycle.
        int slow = nums[0], fast = nums[0];
        do
        {
            slow = nums[slow];
            fast = nums[nums[fast]];
        } while (slow != fast);
        slow = nums[0];
        while (slow != fast)
        {
            slow = nums[slow];
            fast = nums[fast];
        }
        return slow;
    }
}
