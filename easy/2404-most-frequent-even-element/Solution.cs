public class Solution
{
    public int MostFrequentEven(int[] nums)
    {
        var count = new Dictionary<int, int>();
        foreach (int x in nums)
        {
            if (x % 2 == 0) count[x] = count.GetValueOrDefault(x) + 1;
        }
        int best = -1, bestCount = 0;
        foreach (var (x, c) in count)
        {
            if (c > bestCount || (c == bestCount && x < best))
            {
                best = x;
                bestCount = c;
            }
        }
        return best;
    }
}
