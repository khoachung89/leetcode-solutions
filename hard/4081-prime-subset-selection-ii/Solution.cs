public class Solution
{
    public IList<int> MaxPrimeSubset(int n, int s)
    {
        var primes = new List<int>();
        for (int p = 2; p <= n; p++)
        {
            bool ok = true;
            for (int d = 2; d * d <= p; d++) if (p % d == 0) { ok = false; break; }
            if (ok) primes.Add(p);
        }
        int m = primes.Count;
        const int INF = int.MaxValue / 2;
        // f[i, t] = fewest primes from primes[i..] with sum exactly t
        var f = new int[m + 1, s + 1];
        for (int t = 0; t <= s; t++) f[m, t] = INF;
        f[m, 0] = 0;
        for (int i = m - 1; i >= 0; i--)
        {
            int p = primes[i];
            for (int t = 0; t <= s; t++)
            {
                int best = f[i + 1, t];
                if (t >= p && f[i + 1, t - p] + 1 < best) best = f[i + 1, t - p] + 1;
                f[i, t] = best;
            }
        }
        var result = new List<int>();
        int bestSum = 0;
        for (int t = s; t > 0; t--)
        {
            if (f[0, t] < INF) { bestSum = t; break; }
        }
        if (bestSum == 0) return result;
        // rebuild: take the smallest next prime that still allows an optimal finish
        int need = f[0, bestSum];
        int rem = bestSum;
        int k = 0;
        while (need > 0)
        {
            while (!(primes[k] <= rem && f[k + 1, rem - primes[k]] == need - 1)) k++;
            result.Add(primes[k]);
            rem -= primes[k];
            need--;
            k++;
        }
        return result;
    }
}
