public class Solution
{
    public int[] GetAverages(int[] nums, int k)
    {
        int n = nums.Length;
        long width = 2L * k + 1; // k can be up to 1e5, so compute in long
        var result = new int[n];
        Array.Fill(result, -1);
        if (width > n) return result;
        long window = 0; // sum of nums[i - k .. i + k]; up to 1e10, needs long
        for (int i = 0; i < width; i++) window += nums[i];
        for (int i = k; i < n - k; i++)
        {
            if (i > k) window += nums[i + k] - nums[i - k - 1];
            result[i] = (int)(window / width);
        }
        return result;
    }
}
