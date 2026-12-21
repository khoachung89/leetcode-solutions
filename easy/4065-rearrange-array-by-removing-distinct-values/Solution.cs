public class Solution
{
    public int[] RearrangeArray(int[] nums)
    {
        var count = new SortedDictionary<int, int>();
        foreach (int x in nums) count[x] = count.GetValueOrDefault(x) + 1;
        int rounds = count.Values.Max();
        var ans = new List<int>();
        for (int r = 0; r < rounds; r++)
            foreach (var (v, c) in count)
                if (c > r) ans.Add(v);
        return ans.ToArray();
    }
}
