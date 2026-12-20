public class Solution
{
    private const long MOD = 1_000_000_007;

    public int TotalStrength(int[] strength)
    {
        int n = strength.Length;
        // left[i]: previous index with a strictly smaller value (-1 if none)
        // right[i]: next index with a smaller-or-equal value (n if none)
        // so a subarray whose minimum repeats is credited to its rightmost minimum only
        var left = new int[n];
        var right = new int[n];
        Array.Fill(right, n);
        var stack = new Stack<int>();
        for (int i = 0; i < n; i++)
        {
            while (stack.Count > 0 && strength[stack.Peek()] >= strength[i]) right[stack.Pop()] = i;
            left[i] = stack.Count > 0 ? stack.Peek() : -1;
            stack.Push(i);
        }
        // pre[k] = sum of strength[0..k-1]; pp[k] = sum of pre[0..k-1] (both mod MOD)
        var pre = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = (pre[i] + strength[i]) % MOD;
        var pp = new long[n + 2];
        for (int k = 0; k <= n; k++) pp[k + 1] = (pp[k] + pre[k]) % MOD;
        long total = 0;
        for (int i = 0; i < n; i++)
        {
            int l = left[i], r = right[i];
            // sum over a in (l, i], b in [i, r) of (pre[b + 1] - pre[a])
            long plus = (long)(i - l) * ((pp[r + 1] - pp[i + 1] + MOD) % MOD) % MOD;
            long minus = (long)(r - i) * ((pp[i + 1] - pp[l + 1] + MOD) % MOD) % MOD;
            long sum = (plus - minus + MOD) % MOD;
            total = (total + strength[i] * sum) % MOD;
        }
        return (int)total;
    }
}
