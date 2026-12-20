public class Solution
{
    public int[] ClosestPrimes(int left, int right)
    {
        // Sieve of Eratosthenes up to right.
        var composite = new bool[right + 1];
        for (int i = 2; (long)i * i <= right; i++)
        {
            if (!composite[i])
                for (int j = i * i; j <= right; j += i) composite[j] = true;
        }
        var best = new[] { -1, -1 };
        int prev = -1;
        for (int x = Math.Max(left, 2); x <= right; x++)
        {
            if (composite[x]) continue;
            if (prev != -1 && (best[0] == -1 || x - prev < best[1] - best[0]))
                best = new[] { prev, x };
            prev = x;
        }
        return best;
    }
}
