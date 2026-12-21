public class Solution
{
    public int MaxScore(int[] nums, int maxVal)
    {
        int n = nums.Length;
        int M = maxVal;
        foreach (int x in nums) M = Math.Max(M, x);
        var freq = new int[M + 1];
        foreach (int x in nums) freq[x]++;
        var cnt = new int[M + 1]; // elements divisible by d
        for (int d = 1; d <= M; d++) for (int v = d; v <= M; v += d) cnt[d] += freq[v];
        // Moebius function by a linear sieve
        var mu = new int[M + 1];
        mu[1] = 1;
        var comp = new bool[M + 1];
        var primes = new List<int>();
        for (int i = 2; i <= M; i++)
        {
            if (!comp[i]) { primes.Add(i); mu[i] = -1; }
            foreach (int p in primes)
            {
                if ((long)i * p > M) break;
                comp[i * p] = true;
                if (i % p == 0) { mu[i * p] = 0; break; }
                mu[i * p] = -mu[i];
            }
        }
        var coprime = new int[M + 1]; // elements coprime with v
        for (int d = 1; d <= M; d++)
        {
            if (mu[d] == 0 || cnt[d] == 0) continue;
            int add = mu[d] * cnt[d];
            for (int v = d; v <= M; v += d) coprime[v] += add;
        }
        int best = int.MinValue;
        foreach (int x in nums)
        {
            int bad = n - coprime[x] - (x > 1 ? 1 : 0); // keep x and pick it
            best = Math.Max(best, x - bad);
        }
        for (int v = 1; v <= maxVal; v++)
        {
            int bad = n - coprime[v]; // change one element to v and pick it
            best = Math.Max(best, v - Math.Max(bad, 1));
        }
        return best;
    }
}
