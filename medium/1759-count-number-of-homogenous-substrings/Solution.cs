public class Solution
{
    public int CountHomogenous(string s)
    {
        const int MOD = 1_000_000_007;
        long total = 0;
        int run = 0;
        for (int i = 0; i < s.Length; i++)
        {
            run = i > 0 && s[i] == s[i - 1] ? run + 1 : 1;
            total = (total + run) % MOD; // substrings of the run that end at i
        }
        return (int)total;
    }
}
