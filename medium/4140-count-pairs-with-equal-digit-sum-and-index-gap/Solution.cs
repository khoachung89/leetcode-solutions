public class Solution
{
    public long CountPairs(int[] nums, int d)
    {
        int n = nums.Length;
        var sums = new int[n];
        for (int i = 0; i < n; i++)
        {
            int x = nums[i], s = 0;
            while (x > 0) { s += x % 10; x /= 10; }
            sums[i] = s;
        }
        var seen = new long[82]; // digit sum -> count among indices <= j - d
        long total = 0;
        for (int j = 0; j < n; j++)
        {
            if (j - d >= 0) seen[sums[j - d]]++;
            total += seen[sums[j]];
        }
        return total;
    }
}
