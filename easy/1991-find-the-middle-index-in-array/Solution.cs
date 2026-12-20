public class Solution
{
    public int FindMiddleIndex(int[] nums)
    {
        int total = nums.Sum();
        int left = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            if (left == total - left - nums[i]) return i; // left sum equals right sum
            left += nums[i];
        }
        return -1;
    }
}
