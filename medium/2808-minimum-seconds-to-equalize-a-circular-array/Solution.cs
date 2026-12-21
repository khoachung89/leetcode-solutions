public class Solution
{
    public int MinimumSeconds(IList<int> nums)
    {
        int n = nums.Count;
        var first = new Dictionary<int, int>();
        var last = new Dictionary<int, int>();
        var widest = new Dictionary<int, int>(); // value -> largest run of other cells between two of its copies
        for (int i = 0; i < n; i++)
        {
            int v = nums[i];
            if (last.TryGetValue(v, out int prev))
            {
                widest[v] = Math.Max(widest[v], i - prev - 1);
            }
            else
            {
                first[v] = i;
                widest[v] = 0;
            }
            last[v] = i;
        }
        int best = n;
        foreach (var (v, w) in widest)
        {
            // Close the circle: the gap from the last copy around to the first.
            int g = Math.Max(w, n - last[v] + first[v] - 1);
            // A gap of g cells fills from both ends, one cell per side per second.
            best = Math.Min(best, (g + 1) / 2);
        }
        return best;
    }
}
