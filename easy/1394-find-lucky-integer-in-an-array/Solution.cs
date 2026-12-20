public class Solution
{
    public int FindLucky(int[] arr)
    {
        var freq = new Dictionary<int, int>();
        foreach (int x in arr) freq[x] = freq.GetValueOrDefault(x) + 1;
        int best = -1;
        foreach (var (value, times) in freq)
        {
            if (value == times && value > best) best = value;
        }
        return best;
    }
}
