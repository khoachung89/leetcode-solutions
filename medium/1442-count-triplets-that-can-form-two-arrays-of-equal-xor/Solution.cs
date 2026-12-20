public class Solution
{
    public int CountTriplets(int[] arr)
    {
        // Equal prefix xors at indexes a < t give t - a - 1 triplets (every middle cut j works).
        var count = new Dictionary<int, int> { [0] = 1 };
        var indexSum = new Dictionary<int, long> { [0] = 0 };
        int prefix = 0;
        long total = 0;
        for (int t = 1; t <= arr.Length; t++)
        {
            prefix ^= arr[t - 1];
            count.TryGetValue(prefix, out int c);
            indexSum.TryGetValue(prefix, out long s);
            total += (long)c * (t - 1) - s;
            count[prefix] = c + 1;
            indexSum[prefix] = s + t;
        }
        return (int)total;
    }
}
