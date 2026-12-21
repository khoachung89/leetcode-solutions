public class Solution
{
    const int V = 128; // every value is below 2^7, so is every OR

    // out[i][v] = true if some k elements of seq[0..i] have OR equal to v
    static bool[][] Reachable(int[] seq, int k)
    {
        var dp = new bool[k + 1][];
        for (int j = 0; j <= k; j++) dp[j] = new bool[V];
        dp[0][0] = true;
        var output = new bool[seq.Length][];
        for (int i = 0; i < seq.Length; i++)
        {
            int x = seq[i];
            for (int j = Math.Min(i + 1, k); j >= 1; j--)
            {
                var from = dp[j - 1]; var to = dp[j];
                for (int v = 0; v < V; v++) if (from[v]) to[v | x] = true;
            }
            output[i] = (bool[])dp[k].Clone();
        }
        return output;
    }

    public int MaxValue(int[] nums, int k)
    {
        int n = nums.Length;
        var pre = Reachable(nums, k);
        var rev = (int[])nums.Clone();
        Array.Reverse(rev);
        var sufRev = Reachable(rev, k); // sufRev[t] covers nums[n-1-t..n-1]
        int best = 0;
        for (int i = k - 1; i < n - k; i++)
        {
            var left = pre[i]; var right = sufRev[n - 2 - i]; // suffix starting at i + 1
            for (int a = 0; a < V; a++)
            {
                if (!left[a]) continue;
                for (int b = 0; b < V; b++) if (right[b] && (a ^ b) > best) best = a ^ b;
            }
        }
        return best;
    }
}
