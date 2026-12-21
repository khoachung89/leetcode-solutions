public class Solution
{
    public int MinimumDistance(int[] nums)
    {
        // for sorted indices i < j < k the distance is 2 * (k - i),
        // so only three consecutive occurrences of a value matter
        var positions = new Dictionary<int, List<int>>();
        for (int i = 0; i < nums.Length; i++)
        {
            if (!positions.TryGetValue(nums[i], out var list))
            {
                list = new List<int>();
                positions[nums[i]] = list;
            }
            list.Add(i);
        }
        int best = -1;
        foreach (var idx in positions.Values)
        {
            for (int t = 2; t < idx.Count; t++)
            {
                int d = 2 * (idx[t] - idx[t - 2]);
                if (best < 0 || d < best) best = d;
            }
        }
        return best;
    }
}
