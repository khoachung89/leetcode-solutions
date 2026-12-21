public class Solution
{
    public long MinOperationsToMakeMedianK(int[] nums, int k)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int m = a.Length / 2; // larger middle when the length is even
        long ops = 0;
        if (a[m] > k)
        {
            for (int i = m; i >= 0 && a[i] > k; i--) ops += a[i] - k;
        }
        else
        {
            for (int i = m; i < a.Length && a[i] < k; i++) ops += k - a[i];
        }
        return ops;
    }
}
