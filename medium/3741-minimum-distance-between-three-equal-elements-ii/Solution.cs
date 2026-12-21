public class Solution
{
    public int MinimumDistance(int[] nums)
    {
        // distance of sorted indices i < j < k is 2 * (k - i);
        // keep only the last two indices of each value
        var older = new Dictionary<int, int>();
        var newer = new Dictionary<int, int>();
        int best = -1;
        for (int i = 0; i < nums.Length; i++)
        {
            int x = nums[i];
            if (!newer.TryGetValue(x, out int nw))
            {
                newer[x] = i;
                continue;
            }
            if (older.TryGetValue(x, out int old))
            {
                int d = 2 * (i - old);
                if (best < 0 || d < best) best = d;
            }
            older[x] = nw;
            newer[x] = i;
        }
        return best;
    }
}
