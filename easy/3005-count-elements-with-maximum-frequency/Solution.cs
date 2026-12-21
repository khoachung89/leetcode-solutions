public class Solution
{
    public int MaxFrequencyElements(int[] nums)
    {
        var freq = new Dictionary<int, int>();
        foreach (int v in nums) freq[v] = freq.GetValueOrDefault(v) + 1;
        int top = freq.Values.Max();
        return freq.Values.Where(f => f == top).Sum();
    }
}
