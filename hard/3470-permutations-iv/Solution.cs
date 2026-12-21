public class Solution
{
    private const long Cap = 2_000_000_000_000_000L; // anything above the largest k behaves the same

    private static long Mul(long a, long b) => a > Cap / b ? Cap : Math.Min(Cap, a * b);

    public int[] Permute(int n, long k)
    {
        var fact = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = Mul(fact[i - 1], i);

        var used = new bool[n + 1];
        int odds = (n + 1) / 2, evens = n / 2;
        var result = new List<int>();
        int need = -1; // parity required next; -1 means free (first position)
        for (int pos = 0; pos < n; pos++)
        {
            bool placed = false;
            for (int v = 1; v <= n; v++)
            {
                int par = v % 2;
                if (used[v] || (need != -1 && par != need)) continue;
                int o = odds - par, e = evens - (1 - par);
                // The rest must alternate starting with the other parity.
                if (par == 1 && o != e && o != e - 1) continue;
                if (par == 0 && e != o && e != o - 1) continue;
                long count = Mul(fact[o], fact[e]);
                if (k > count)
                {
                    k -= count;
                    continue;
                }
                used[v] = true;
                result.Add(v);
                odds = o;
                evens = e;
                need = 1 - par;
                placed = true;
                break;
            }
            if (!placed) return new int[0];
        }
        return result.ToArray();
    }
}
