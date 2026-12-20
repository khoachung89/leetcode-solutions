public class Solution
{
    public int MostFrequent(int[] nums, int key)
    {
        var count = new Dictionary<int, int>(); // target -> times it directly follows key
        int best = -1, bestCount = 0;
        for (int i = 0; i + 1 < nums.Length; i++)
        {
            if (nums[i] != key) continue;
            int t = nums[i + 1];
            count.TryGetValue(t, out int c);
            count[t] = ++c;
            if (c > bestCount)
            {
                best = t;
                bestCount = c;
            }
        }
        return best;
    }
}
