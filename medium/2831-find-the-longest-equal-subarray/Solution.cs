public class Solution
{
    public int LongestEqualSubarray(IList<int> nums, int k)
    {
        var positions = new Dictionary<int, List<int>>();
        for (int i = 0; i < nums.Count; i++)
        {
            if (!positions.TryGetValue(nums[i], out var list))
            {
                list = new List<int>();
                positions[nums[i]] = list;
            }
            list.Add(i);
        }
        int best = 0;
        foreach (var pos in positions.Values)
        {
            int left = 0;
            for (int right = 0; right < pos.Count; right++)
            {
                // Elements to delete between pos[left] and pos[right].
                while (pos[right] - pos[left] - (right - left) > k) left++;
                best = Math.Max(best, right - left + 1);
            }
        }
        return best;
    }
}
