public class Solution
{
    public int BeautifulPartitions(string s, int k, int minLength)
    {
        const int MOD = 1_000_000_007;
        int n = s.Length;
        static bool IsPrime(char c) => c == '2' || c == '3' || c == '5' || c == '7';
        if (!IsPrime(s[0]) || IsPrime(s[n - 1])) return 0;

        // prev[p]: ways to split s[0..p) into j - 1 parts, p being a legal boundary
        var prev = new int[n + 1];
        prev[0] = 1;
        for (int j = 0; j < k; j++)
        {
            var cur = new int[n + 1];
            int acc = 0; // sum of prev[p] over boundaries p <= i - minLength
            for (int i = minLength; i <= n; i++)
            {
                acc = (acc + prev[i - minLength]) % MOD;
                // a cut before index i: the left part ends on a non-prime, the right starts on a prime
                if (i == n || (!IsPrime(s[i - 1]) && IsPrime(s[i]))) cur[i] = acc;
            }
            prev = cur;
        }
        return prev[n];
    }
}
