public class Solution
{
    public int MaxNonOverlapping(int[] nums, int target)
    {
        var seen = new HashSet<long> { 0 }; // prefix sums since the last chosen subarray ended
        long prefix = 0;
        int count = 0;
        foreach (int x in nums)
        {
            prefix += x;
            if (seen.Contains(prefix - target))
            {
                // greedily close a subarray here and start fresh
                count++;
                seen.Clear();
                seen.Add(prefix);
            }
            else
            {
                seen.Add(prefix);
            }
        }
        return count;
    }
}
