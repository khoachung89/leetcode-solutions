public class Solution
{
    private const long MOD = 1_000_000_007;

    private static long PowMod(long b, long e)
    {
        long result = 1;
        b %= MOD;
        while (e > 0)
        {
            if ((e & 1) == 1) result = result * b % MOD;
            b = b * b % MOD;
            e >>= 1;
        }
        return result;
    }

    public int CountAnagrams(string s)
    {
        int n = s.Length;
        var fact = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        var invFact = new long[n + 1];
        invFact[n] = PowMod(fact[n], MOD - 2); // Fermat: a^(p-2) is a's inverse mod prime p
        for (int i = n; i > 0; i--) invFact[i - 1] = invFact[i] * i % MOD;

        long answer = 1;
        foreach (string word in s.Split(' '))
        {
            // distinct arrangements of one word: len! / prod(count!)
            answer = answer * fact[word.Length] % MOD;
            var counts = new int[26];
            foreach (char ch in word) counts[ch - 'a']++;
            foreach (int c in counts) answer = answer * invFact[c] % MOD;
        }
        return (int)answer;
    }
}
