public class Solution
{
    public int MaxFixedPoints(int[] nums)
    {
        // keep elements with v <= i; a chain needs v strictly increasing and d = i - v non-decreasing
        var items = new List<(int d, int v)>();
        for (int i = 0; i < nums.Length; i++)
            if (nums[i] <= i) items.Add((i - nums[i], nums[i]));
        items.Sort();
        var tails = new List<int>(); // strictly increasing LIS on v
        foreach (var (_, v) in items)
        {
            int lo = 0, hi = tails.Count;
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                if (tails[mid] < v) lo = mid + 1;
                else hi = mid;
            }
            if (lo == tails.Count) tails.Add(v);
            else tails[lo] = v;
        }
        return tails.Count;
    }
}
