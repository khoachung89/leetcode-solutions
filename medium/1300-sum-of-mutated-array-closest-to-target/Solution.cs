public class Solution
{
    public int FindBestValue(int[] arr, int target)
    {
        var a = (int[])arr.Clone();
        Array.Sort(a);
        int n = a.Length;
        long remaining = target; // target minus the values below the cap, which stay as they are
        for (int i = 0; i < n; i++)
        {
            long cnt = n - i; // a[i..] would all be replaced by the cap
            if ((long)a[i] * cnt >= remaining)
            {
                // The cap lies in [a[i-1], a[i]]: the best real value is remaining / cnt.
                long v = remaining / cnt;
                // Round to the closer integer; on a tie keep the smaller one.
                if (remaining - v * cnt > (v + 1) * cnt - remaining) v++;
                return (int)v;
            }
            remaining -= a[i];
        }
        // Even with no cutting the sum is below target: the largest value is best.
        return a[n - 1];
    }
}
