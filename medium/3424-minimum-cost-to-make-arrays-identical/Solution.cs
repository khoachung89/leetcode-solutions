public class Solution
{
    public long MinCost(int[] arr, int[] brr, long k)
    {
        // Without rearranging: fix each position directly.
        long direct = 0;
        for (int i = 0; i < arr.Length; i++) direct += Math.Abs((long)arr[i] - brr[i]);
        // One rearrangement (cost k) can produce any order, so pair sorted values.
        var a = (int[])arr.Clone();
        var b = (int[])brr.Clone();
        Array.Sort(a);
        Array.Sort(b);
        long matched = 0;
        for (int i = 0; i < a.Length; i++) matched += Math.Abs((long)a[i] - b[i]);
        return Math.Min(direct, k + matched);
    }
}
