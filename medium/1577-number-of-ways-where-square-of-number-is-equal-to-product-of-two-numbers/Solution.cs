public class Solution
{
    public int NumTriplets(int[] nums1, int[] nums2)
    {
        return (int)(Count(nums1, nums2) + Count(nums2, nums1));
    }

    private static long Count(int[] squares, int[] factors)
    {
        var freq = new Dictionary<long, long>();
        foreach (int v in factors) freq[v] = freq.GetValueOrDefault(v) + 1;
        long total = 0;
        foreach (int x in squares)
        {
            long target = (long)x * x;
            foreach (var (a, ca) in freq)
            {
                if (target % a != 0) continue;
                long b = target / a;
                if (b == a) total += ca * (ca - 1) / 2; // two different indexes with the same value
                else if (b > a && freq.TryGetValue(b, out long cb)) total += ca * cb; // each unordered value pair once
            }
        }
        return total;
    }
}
