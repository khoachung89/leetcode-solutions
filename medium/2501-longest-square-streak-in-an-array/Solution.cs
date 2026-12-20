public class Solution
{
    public int LongestSquareStreak(int[] nums)
    {
        var present = new HashSet<long>();
        foreach (int x in nums) present.Add(x);
        int best = 0;
        foreach (long x in present)
        {
            int length = 0;
            long cur = x;
            while (present.Contains(cur))
            {
                length++;
                cur = cur * cur; // long: squares of values up to 10^5 fit
            }
            best = Math.Max(best, length);
        }
        return best >= 2 ? best : -1;
    }
}
