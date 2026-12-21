public class Solution
{
    private const long MOD = 1_000_000_007;

    public int CountNumbers(string l, string r, int b)
    {
        // binomials up to (digits + b) choose (b - 1)
        int size = r.Length * 4 + b + 2;
        var comb = new long[size, b];
        for (int i = 0; i < size; i++)
        {
            comb[i, 0] = 1;
            for (int j = 1; j <= Math.Min(i, b - 1); j++) comb[i, j] = (comb[i - 1, j - 1] + comb[i - 1, j]) % MOD;
        }

        // numbers in [0, X] whose base-b digits never decrease (leading zeros allowed)
        long CountUpTo(List<int> ds)
        {
            int n = ds.Count;
            long total = 0;
            int prev = 0;
            for (int i = 0; i < n; i++)
            {
                int x = ds[i], rem = n - i - 1;
                for (int d = prev; d < x; d++) total = (total + comb[rem + b - 1 - d, b - 1 - d]) % MOD;
                if (x < prev) return total;
                prev = x;
            }
            return (total + 1) % MOD;
        }

        var lo = ToBase(l, b);
        bool nonDecreasing = true;
        for (int i = 0; i + 1 < lo.Count; i++) if (lo[i] > lo[i + 1]) nonDecreasing = false;
        long ans = CountUpTo(ToBase(r, b)) - CountUpTo(lo) + (nonDecreasing ? 1 : 0);
        return (int)(((ans % MOD) + MOD) % MOD);
    }

    // repeated long division of the decimal digit list by b
    private static List<int> ToBase(string s, int b)
    {
        var num = s.Select(c => c - '0').ToList();
        var output = new List<int>();
        while (num.Count > 0)
        {
            var rest = new List<int>();
            int rem = 0;
            foreach (int d in num)
            {
                rem = rem * 10 + d;
                int q = rem / b;
                if (rest.Count > 0 || q > 0) rest.Add(q);
                rem %= b;
            }
            output.Add(rem);
            num = rest;
        }
        if (output.Count == 0) output.Add(0);
        output.Reverse();
        return output;
    }
}
