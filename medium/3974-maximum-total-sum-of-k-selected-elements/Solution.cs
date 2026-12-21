public class Solution
{
    public long MaxSum(int[] nums, int k, int mul)
    {
        var sorted = (int[])nums.Clone();
        Array.Sort(sorted);
        int n = sorted.Length;
        long total = 0;
        // the j-th processed element can be scaled by max(1, mul - j); pair big with big
        for (int j = 0; j < k; j++) total += (long)sorted[n - 1 - j] * Math.Max(1, mul - j);
        return total;
    }
}
