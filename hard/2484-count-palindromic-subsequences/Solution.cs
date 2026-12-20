public class Solution
{
    public int CountPalindromes(string s)
    {
        // A length-5 palindrome is a b ? b a: pick a middle index, then a pair
        // (a, b) on its left and the mirrored pair (b, a) on its right.
        const long MOD = 1_000_000_007;
        int n = s.Length;

        // Pair counts of the suffix: sufPair[x, y] = #(j < k) with s[j] = x, s[k] = y.
        var sufCnt = new long[10];
        var sufPair = new long[10, 10];
        for (int i = n - 1; i >= 0; i--)
        {
            int c = s[i] - '0';
            for (int y = 0; y < 10; y++) sufPair[c, y] += sufCnt[y];
            sufCnt[c]++;
        }

        var preCnt = new long[10];
        var prePair = new long[10, 10];
        long total = 0;
        for (int i = 0; i < n; i++)
        {
            int c = s[i] - '0';
            // drop the middle from the suffix: first the single, then pairs starting at it
            sufCnt[c]--;
            for (int y = 0; y < 10; y++) sufPair[c, y] -= sufCnt[y];
            // left pair (a, b) must match right pair (b, a)
            for (int a = 0; a < 10; a++)
                for (int b = 0; b < 10; b++)
                    if (prePair[a, b] != 0)
                        total = (total + prePair[a, b] * sufPair[b, a] % MOD) % MOD;
            // add the middle to the prefix: pairs ending at it, then the single
            for (int x = 0; x < 10; x++) prePair[x, c] += preCnt[x];
            preCnt[c]++;
        }
        return (int)total;
    }
}
