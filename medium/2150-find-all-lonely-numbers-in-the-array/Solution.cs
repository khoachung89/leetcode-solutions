public class Solution
{
    public IList<int> FindLonely(int[] nums)
    {
        var count = new Dictionary<int, int>();
        foreach (int x in nums) count[x] = count.GetValueOrDefault(x) + 1;
        // lonely: seen exactly once, and neither neighbour value is present
        var result = new List<int>();
        foreach (var (x, c) in count)
        {
            if (c == 1 && !count.ContainsKey(x - 1) && !count.ContainsKey(x + 1)) result.Add(x);
        }
        return result;
    }
}
