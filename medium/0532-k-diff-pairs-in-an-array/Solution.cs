public class Solution
{
    public int FindPairs(int[] nums, int k)
    {
        var count = new Dictionary<int, int>();
        foreach (int x in nums) count[x] = count.GetValueOrDefault(x) + 1;
        int pairs = 0;
        foreach (var (x, c) in count)
        {
            if (k == 0)
            {
                if (c > 1) pairs++; // a pair (x, x) needs the value twice
            }
            else if (count.ContainsKey(x + k))
            {
                pairs++; // each distinct x counted once with partner x + k
            }
        }
        return pairs;
    }
}
