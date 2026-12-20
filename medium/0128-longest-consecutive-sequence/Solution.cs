public class Solution
{
    public int LongestConsecutive(int[] nums)
    {
        // long values so that x - 1 and end + 1 cannot overflow at the int limits.
        var values = new HashSet<long>(nums.Select(n => (long)n));
        int best = 0;
        foreach (long x in values)
        {
            if (values.Contains(x - 1)) continue; // x is not the start of its run
            long end = x;
            while (values.Contains(end + 1)) end++;
            best = Math.Max(best, (int)(end - x + 1));
        }
        return best;
    }
}
