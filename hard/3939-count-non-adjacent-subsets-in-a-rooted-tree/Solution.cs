public class Solution
{
    private const long MOD = 1_000_000_007;

    public int CountValidSubsets(int[] parent, int[] nums, int k)
    {
        int n = parent.Length;
        // outS[v][r] / inS[v][r]: subsets of v's subtree with sum % k == r,
        // with v left out / taken (the empty set counts in outS[v][0])
        var outS = new long[n][];
        var inS = new long[n][];
        for (int v = 0; v < n; v++)
        {
            outS[v] = new long[k];
            outS[v][0] = 1;
            inS[v] = new long[k];
            inS[v][nums[v] % k] = 1;
        }
        // parent[i] < i, so going from n - 1 down finishes every child before its parent
        for (int c = n - 1; c >= 1; c--)
        {
            int p = parent[c];
            var either = new long[k];
            for (int r = 0; r < k; r++) either[r] = (outS[c][r] + inS[c][r]) % MOD;
            outS[p] = Combine(outS[p], either, k); // p left out: child free
            inS[p] = Combine(inS[p], outS[c], k);  // p taken: child must be left out
        }
        return (int)((outS[0][0] + inS[0][0] - 1 + MOD) % MOD); // drop the empty set
    }

    // cyclic convolution modulo k
    private static long[] Combine(long[] a, long[] b, int k)
    {
        var res = new long[k];
        for (int r = 0; r < k; r++)
        {
            if (a[r] == 0) continue;
            for (int s = 0; s < k; s++)
            {
                if (b[s] == 0) continue;
                int t = (r + s) % k;
                res[t] = (res[t] + a[r] * b[s]) % MOD;
            }
        }
        return res;
    }
}
