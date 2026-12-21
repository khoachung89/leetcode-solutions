public class Solution
{
    public int MaxDistinctElements(int[] nums, int k)
    {
        var sorted = (int[])nums.Clone();
        Array.Sort(sorted);
        int count = 0;
        long last = long.MinValue / 2; // largest value used so far
        foreach (int x in sorted)
        {
            long candidate = Math.Max(last + 1, (long)x - k);
            if (candidate <= (long)x + k)
            {
                count++;
                last = candidate;
            }
        }
        return count;
    }
}
