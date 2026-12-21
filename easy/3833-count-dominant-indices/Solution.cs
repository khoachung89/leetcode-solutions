public class Solution
{
    public int DominantIndices(int[] nums)
    {
        int n = nums.Length, count = 0;
        long suffix = 0; // sum of nums[i + 1 ..]
        for (int i = n - 1; i >= 0; i--)
        {
            int cnt = n - 1 - i;
            if (cnt > 0 && (long)nums[i] * cnt > suffix) count++; // nums[i] > suffix / cnt
            suffix += nums[i];
        }
        return count;
    }
}
