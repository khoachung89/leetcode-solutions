public class Solution
{
    public int[] FindPermutation(int[] nums)
    {
        int n = nums.Length;
        int full = (1 << n) - 1;
        // cost[mask, last]: cheapest way to finish the cycle when the values in
        // mask are placed (0 always first) and `last` is the most recent one.
        var cost = new int[1 << n, n];
        for (int last = 0; last < n; last++) cost[full, last] = Math.Abs(last - nums[0]);
        for (int mask = full - 1; mask > 0; mask--)
        {
            if ((mask & 1) == 0) continue;
            for (int last = 0; last < n; last++)
            {
                if (((mask >> last) & 1) == 0) continue;
                int best = int.MaxValue;
                for (int nxt = 0; nxt < n; nxt++)
                {
                    if (((mask >> nxt) & 1) != 0) continue;
                    int c = Math.Abs(last - nums[nxt]) + cost[mask | (1 << nxt), nxt];
                    if (c < best) best = c;
                }
                cost[mask, last] = best;
            }
        }
        var perm = new List<int> { 0 };
        int cur = 1, prev = 0;
        while (cur != full)
        {
            for (int nxt = 0; nxt < n; nxt++)
            {
                if (((cur >> nxt) & 1) != 0) continue;
                if (Math.Abs(prev - nums[nxt]) + cost[cur | (1 << nxt), nxt] == cost[cur, prev])
                {
                    perm.Add(nxt);
                    cur |= 1 << nxt;
                    prev = nxt;
                    break;
                }
            }
        }
        return perm.ToArray();
    }
}
