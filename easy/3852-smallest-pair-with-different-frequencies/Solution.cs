public class Solution
{
    public int[] MinDistinctFreqPair(int[] nums)
    {
        var freq = new Dictionary<int, int>();
        foreach (int x in nums) freq[x] = freq.GetValueOrDefault(x) + 1;
        var values = freq.Keys.OrderBy(v => v).ToArray();
        for (int i = 0; i < values.Length; i++)
            for (int j = i + 1; j < values.Length; j++)
                if (freq[values[i]] != freq[values[j]]) return new[] { values[i], values[j] };
        return new[] { -1, -1 };
    }
}
