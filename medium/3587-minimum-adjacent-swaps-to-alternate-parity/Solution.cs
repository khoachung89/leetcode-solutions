public class Solution
{
    public int MinSwaps(int[] nums)
    {
        int n = nums.Length;
        var evens = new List<int>();
        for (int i = 0; i < n; i++) if (nums[i] % 2 == 0) evens.Add(i);
        long best = -1;
        // evens go to indexes start, start + 2, ...; each keeps its relative order
        foreach (int start in new[] { 0, 1 })
        {
            int need = (n - start + 1) / 2; // how many even slots this pattern has
            if (evens.Count != need) continue;
            long cost = 0;
            for (int i = 0; i < evens.Count; i++) cost += Math.Abs(evens[i] - (start + 2 * i));
            if (best == -1 || cost < best) best = cost;
        }
        return (int)best;
    }
}
