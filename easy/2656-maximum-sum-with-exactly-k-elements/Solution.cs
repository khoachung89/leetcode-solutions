public class Solution
{
    public int MaximizeSum(int[] nums, int k)
    {
        int m = nums.Max();
        // picks are m, m + 1, ..., m + k - 1
        return m * k + k * (k - 1) / 2;
    }
}
