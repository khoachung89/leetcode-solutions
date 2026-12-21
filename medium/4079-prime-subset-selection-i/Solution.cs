public class Solution
{
    public IList<int> MaxPrimes(int n, int s)
    {
        // to pick as many primes as possible, pick the smallest ones first
        var result = new List<int>();
        if (n < 2) return result;
        var composite = new bool[n + 1];
        for (long i = 2; i * i <= n; i++)
        {
            if (!composite[i])
                for (long j = i * i; j <= n; j += i) composite[j] = true;
        }
        long total = 0;
        for (int p = 2; p <= n; p++)
        {
            if (composite[p]) continue;
            if (total + p > s) break;
            total += p;
            result.Add(p);
        }
        return result;
    }
}
