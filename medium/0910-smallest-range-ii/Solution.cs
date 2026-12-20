public class Solution
{
    public int SmallestRangeII(int[] nums, int k)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int n = a.Length;
        int best = a[n - 1] - a[0]; // everything moved the same way
        for (int i = 0; i < n - 1; i++)
        {
            // a[0..i] go up by k, a[i+1..] go down by k
            int hi = Math.Max(a[i] + k, a[n - 1] - k);
            int lo = Math.Min(a[0] + k, a[i + 1] - k);
            best = Math.Min(best, hi - lo);
        }
        return best;
    }
}
