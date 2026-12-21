public class Solution
{
    public int CountGoodRotations(int[] nums)
    {
        int n = nums.Length, h = n / 2;
        long total = 0, window = 0; // window = first half of the rotation starting at r
        foreach (int x in nums) total += x;
        for (int i = 0; i < h; i++) window += nums[i];
        int good = 0;
        for (int r = 0; r < n; r++)
        {
            if (2 * window > total) good++;
            window += nums[(r + h) % n] - nums[r];
        }
        return good;
    }
}
