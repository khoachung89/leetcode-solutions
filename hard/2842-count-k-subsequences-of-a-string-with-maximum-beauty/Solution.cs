public class Solution
{
    public int CountKSubsequencesWithMaxBeauty(string s, int k)
    {
        const long MOD = 1_000_000_007;
        var freq = new int[26];
        foreach (char ch in s) freq[ch - 'a']++;
        var f = freq.Where(v => v > 0).OrderByDescending(v => v).ToList();
        if (k > f.Count) return 0;
        int x = f[k - 1]; // smallest frequency that must be used
        long ans = 1;
        int above = 0;
        foreach (int v in f)
        {
            if (v > x)
            {
                // these letters are always chosen
                ans = ans * v % MOD;
                above++;
            }
        }
        int ties = f.Count(v => v == x); // letters whose frequency equals x
        int need = k - above; // how many of the ties we pick
        long comb = 1; // C(ties, need) with ties <= 26 fits in a long
        for (int i = 0; i < need; i++) comb = comb * (ties - i) / (i + 1);
        long p = 1;
        for (int i = 0; i < need; i++) p = p * x % MOD;
        return (int)(ans * (comb % MOD) % MOD * p % MOD);
    }
}
