public class Solution
{
    public int FindLHS(int[] nums)
    {
        var count = new Dictionary<long, int>();
        foreach (int x in nums) count[x] = count.GetValueOrDefault(x) + 1;
        int best = 0;
        // A harmonious subsequence uses only the values x and x + 1 (both present).
        foreach (var (x, c) in count)
        {
            if (count.TryGetValue(x + 1, out int next)) best = Math.Max(best, c + next);
        }
        return best;
    }
}
