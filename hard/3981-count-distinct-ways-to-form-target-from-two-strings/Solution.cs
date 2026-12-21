public class Solution
{
    private const int Mod = 1_000_000_007;

    public int InterleaveCharacters(string word1, string word2, string target)
    {
        int n1 = word1.Length, n2 = word2.Length, L = target.Length;
        // F[p, q] = ways to finish target[i:] using word1 indices >= p and word2 indices >= q
        var F = new int[n1 + 1, n2 + 1];
        for (int p = 0; p <= n1; p++)
            for (int q = 0; q <= n2; q++) F[p, q] = 1;
        for (int i = L - 1; i >= 0; i--)
        {
            char ch = target[i];
            // A[p, q] = ways when target[i] comes from word1 at some index >= p
            var A = new int[n1 + 2, n2 + 1];
            for (int p = n1 - 1; p >= 0; p--)
            {
                bool match = word1[p] == ch;
                for (int q = 0; q <= n2; q++)
                    A[p, q] = match ? (A[p + 1, q] + F[p + 1, q]) % Mod : A[p + 1, q];
            }
            var G = new int[n1 + 1, n2 + 1];
            for (int p = 0; p <= n1; p++)
            {
                int b = 0; // ways when target[i] comes from word2 at some index >= q
                G[p, n2] = A[p, n2];
                for (int q = n2 - 1; q >= 0; q--)
                {
                    if (word2[q] == ch) b = (b + F[p, q + 1]) % Mod;
                    G[p, q] = (A[p, q] + b) % Mod;
                }
            }
            F = G;
        }
        long result = (long)F[0, 0] - Single(word1, target) - Single(word2, target);
        return (int)(((result % Mod) + Mod) % Mod);
    }

    // ways to pick target as a subsequence of one word alone
    private static int Single(string word, string target)
    {
        int L = target.Length;
        var dp = new int[L + 1];
        dp[0] = 1;
        foreach (char c in word)
            for (int j = L; j >= 1; j--)
                if (target[j - 1] == c) dp[j] = (dp[j] + dp[j - 1]) % Mod;
        return dp[L];
    }
}
