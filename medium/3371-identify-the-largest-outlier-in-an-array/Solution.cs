public class Solution
{
    public int GetLargestOutlier(int[] nums)
    {
        long total = 0;
        var count = new Dictionary<int, int>();
        foreach (int x in nums)
        {
            total += x;
            count[x] = count.GetValueOrDefault(x) + 1;
        }
        int best = int.MinValue;
        foreach (int x in count.Keys)
        {
            long rest = total - x; // special numbers plus their sum = 2 * sum element
            if (rest % 2 != 0) continue;
            long s = rest / 2;
            if (s < int.MinValue || s > int.MaxValue) continue;
            int need = s == x ? 2 : 1; // the sum element must be a different index
            if (count.GetValueOrDefault((int)s) >= need && x > best) best = x;
        }
        return best;
    }
}
