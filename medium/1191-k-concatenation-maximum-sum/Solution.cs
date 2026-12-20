public class Solution
{
    private const long Mod = 1_000_000_007;

    public int KConcatenationMaxSum(int[] arr, int k)
    {
        if (k == 1) return (int)(Kadane(arr, 1) % Mod);
        long best = Kadane(arr, 2); // covers any run crossing one seam
        long total = 0;
        foreach (int x in arr) total += x;
        if (total > 0) best += (k - 2) * total; // whole middle copies only help when positive
        return (int)(best % Mod);
    }

    private static long Kadane(int[] arr, int times)
    {
        long best = 0, cur = 0; // the empty subarray is allowed
        for (int t = 0; t < times; t++)
            foreach (int x in arr)
            {
                cur = Math.Max(cur + x, x);
                best = Math.Max(best, cur);
            }
        return best;
    }
}
