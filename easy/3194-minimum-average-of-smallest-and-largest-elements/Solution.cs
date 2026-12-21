public class Solution
{
    public double MinimumAverage(int[] nums)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int n = a.Length, best = int.MaxValue;
        // the k-th removal pairs the k-th smallest with the k-th largest
        for (int i = 0; i < n / 2; i++) best = Math.Min(best, a[i] + a[n - 1 - i]);
        return best / 2.0;
    }
}
