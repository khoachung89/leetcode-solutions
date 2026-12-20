public class Solution
{
    public int MaxSumRangeQuery(int[] nums, int[][] requests)
    {
        const long MOD = 1_000_000_007;
        int n = nums.Length;
        // Difference array: how many requests cover each index.
        var diff = new int[n + 1];
        foreach (var r in requests)
        {
            diff[r[0]]++;
            diff[r[1] + 1]--;
        }
        var freq = new int[n];
        int running = 0;
        for (int i = 0; i < n; i++)
        {
            running += diff[i];
            freq[i] = running;
        }
        // Largest numbers go to the most-requested indexes.
        var sorted = (int[])nums.Clone();
        Array.Sort(sorted);
        Array.Sort(freq);
        long total = 0;
        for (int i = 0; i < n; i++)
            total = (total + (long)sorted[i] * freq[i]) % MOD;
        return (int)total;
    }
}
