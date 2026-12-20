public class Solution
{
    public bool CanPartitionKSubsets(int[] nums, int k)
    {
        int total = nums.Sum();
        if (total % k != 0) return false;
        int target = total / k;
        var sorted = (int[])nums.Clone();
        Array.Sort(sorted);
        int n = sorted.Length;
        if (sorted[n - 1] > target) return false;
        // fill[mask]: with the numbers in mask placed (buckets filled in order),
        // how full the current bucket is; -1 = this set cannot be reached.
        // The value is fixed by the set alone: sum(mask) % target.
        var fill = new int[1 << n];
        Array.Fill(fill, -1);
        fill[0] = 0;
        for (int mask = 0; mask < 1 << n; mask++)
        {
            if (fill[mask] < 0) continue;
            int room = target - fill[mask];
            for (int i = 0; i < n; i++)
            {
                if (((mask >> i) & 1) == 1) continue;
                if (sorted[i] > room) break; // sorted: every later number is too big as well
                int nxt = mask | (1 << i);
                if (fill[nxt] < 0) fill[nxt] = (fill[mask] + sorted[i]) % target; // full bucket wraps to 0
            }
        }
        return fill[(1 << n) - 1] == 0;
    }
}
