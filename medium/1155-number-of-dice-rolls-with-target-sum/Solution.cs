public class Solution
{
    public int NumRollsToTarget(int n, int k, int target)
    {
        const long MOD = 1_000_000_007;
        // ways[s]: number of ways the dice rolled so far add up to s.
        var ways = new long[target + 1];
        ways[0] = 1;
        for (int die = 0; die < n; die++)
        {
            var next = new long[target + 1];
            long window = 0; // ways[s-k] + ... + ways[s-1]
            for (int s = 1; s <= target; s++)
            {
                window += ways[s - 1];
                if (s - k - 1 >= 0) window -= ways[s - k - 1];
                window = ((window % MOD) + MOD) % MOD;
                next[s] = window;
            }
            ways = next;
        }
        return (int)ways[target];
    }
}
