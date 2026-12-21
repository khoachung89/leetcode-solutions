public class Solution
{
    public long MinimumMoves(int[] nums, int k, int maxChanges)
    {
        // ones next to Alice are the cheapest: a run of up to 3 consecutive ones
        // costs 0 (under her), 1, 1 (neighbours)
        int near = 0, run = 0;
        foreach (int v in nums)
        {
            run = v == 1 ? run + 1 : 0;
            near = Math.Max(near, Math.Min(run, 3));
        }
        near = Math.Min(near, k);
        if (near + maxChanges >= k)
        {
            // every other one comes from a change: create next to Alice, swap in (2 moves)
            return Math.Max(near - 1, 0) + 2L * (k - near);
        }

        // use every change (2 moves each); fetch the rest from real ones, cost = distance
        int need = k - maxChanges;
        var pos = new List<int>();
        for (int i = 0; i < nums.Length; i++) if (nums[i] == 1) pos.Add(i);
        var pre = new long[pos.Count + 1];
        for (int i = 0; i < pos.Count; i++) pre[i + 1] = pre[i] + pos[i];
        long best = long.MaxValue;
        for (int left = 0; left + need <= pos.Count; left++)
        {
            int right = left + need - 1;
            int mid = (left + right) / 2; // Alice stands at the median one
            long cost = (long)pos[mid] * (mid - left) - (pre[mid] - pre[left])
                + (pre[right + 1] - pre[mid + 1]) - (long)pos[mid] * (right - mid);
            best = Math.Min(best, cost);
        }
        return best + 2L * maxChanges;
    }
}
