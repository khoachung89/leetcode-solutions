public class Solution
{
    public int[] Shuffle(int[] nums, int n)
    {
        // Interleave the first half (x's) with the second half (y's).
        var result = new int[2 * n];
        for (int i = 0; i < n; i++)
        {
            result[2 * i] = nums[i];
            result[2 * i + 1] = nums[i + n];
        }
        return result;
    }
}
