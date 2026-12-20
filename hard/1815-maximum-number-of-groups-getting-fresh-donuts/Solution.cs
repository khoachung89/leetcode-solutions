public class Solution
{
    private int b;
    private int[] cnt = Array.Empty<int>();
    private long[] pow = Array.Empty<long>();
    private readonly Dictionary<long, int> memo = new();

    public int MaxHappyGroups(int batchSize, int[] groups)
    {
        b = batchSize;
        cnt = new int[b];
        foreach (int g in groups) cnt[g % b]++;
        int ans = cnt[0];
        cnt[0] = 0;
        // Pair r with b - r: each such pair makes one leftover-free round.
        for (int r = 1; r < b; r++)
        {
            int s = b - r;
            if (r < s)
            {
                int p = Math.Min(cnt[r], cnt[s]);
                ans += p;
                cnt[r] -= p;
                cnt[s] -= p;
            }
            else if (r == s)
            {
                ans += cnt[r] / 2;
                cnt[r] %= 2;
            }
        }
        // Encode the remaining counts in base 31 (each count is at most 30).
        pow = new long[b];
        pow[0] = 1;
        if (b > 1) pow[1] = 1;
        for (int r = 2; r < b; r++) pow[r] = pow[r - 1] * 31;
        long key = 0;
        for (int r = 1; r < b; r++) key += cnt[r] * pow[r];
        memo.Clear();
        return ans + Dfs(key, 0);
    }

    // The leftover is fixed by which groups are already served, so key alone identifies the state.
    private int Dfs(long key, int left)
    {
        if (key == 0) return 0;
        if (memo.TryGetValue(key, out int hit)) return hit;
        int happy = left == 0 ? 1 : 0;
        int best = 0;
        for (int r = 1; r < b; r++)
        {
            if (cnt[r] > 0)
            {
                cnt[r]--;
                best = Math.Max(best, happy + Dfs(key - pow[r], (left + r) % b));
                cnt[r]++;
            }
        }
        memo[key] = best;
        return best;
    }
}
