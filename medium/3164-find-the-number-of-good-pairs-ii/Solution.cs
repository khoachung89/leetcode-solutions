public class Solution
{
    public long NumberOfPairs(int[] nums1, int[] nums2, int k)
    {
        int top = 0;
        foreach (int a in nums1) if (a % k == 0) top = Math.Max(top, a / k);
        if (top == 0) return 0;
        var reduced = new long[top + 1];
        foreach (int a in nums1) if (a % k == 0) reduced[a / k]++;
        var times = new Dictionary<int, long>();
        foreach (int b in nums2) times[b] = times.GetValueOrDefault(b) + 1;
        long total = 0;
        foreach (var (b, t) in times)
        {
            long hits = 0;
            for (int m = b; m <= top; m += b) hits += reduced[m];
            total += hits * t;
        }
        return total;
    }
}
