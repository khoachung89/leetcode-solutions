public class Solution
{
    public int PartitionDisjoint(int[] nums)
    {
        int leftMax = nums[0]; // max of the current left part
        int seenMax = nums[0]; // max of everything seen so far
        int length = 1;
        for (int i = 1; i < nums.Length; i++)
        {
            int x = nums[i];
            seenMax = Math.Max(seenMax, x);
            if (x < leftMax)
            {
                length = i + 1;
                leftMax = seenMax;
            }
        }
        return length;
    }
}
