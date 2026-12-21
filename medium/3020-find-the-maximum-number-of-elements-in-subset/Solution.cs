public class Solution
{
    public int MaximumLength(int[] nums)
    {
        var count = new Dictionary<long, int>();
        foreach (int v in nums) count[v] = count.GetValueOrDefault(v) + 1;
        int best = 0;
        int ones = count.GetValueOrDefault(1L);
        if (ones > 0) best = ones % 2 == 1 ? ones : ones - 1; // 1, 1, ..., 1 needs an odd length
        foreach (long start in count.Keys)
        {
            if (start == 1) continue;
            int length = 0;
            long x = start;
            while (count.GetValueOrDefault(x) >= 2) // x can sit on both sides of the peak
            {
                x *= x;
                length += 2;
            }
            length += count.ContainsKey(x) ? 1 : -1; // x is the peak, or step back one level
            best = Math.Max(best, length);
        }
        return best;
    }
}
