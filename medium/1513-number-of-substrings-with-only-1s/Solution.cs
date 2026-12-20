public class Solution
{
    public int NumSub(string s)
    {
        const long MOD = 1_000_000_007;
        long total = 0, run = 0;
        foreach (char ch in s)
        {
            run = ch == '1' ? run + 1 : 0;
            total = (total + run) % MOD; // substrings of ones that end here
        }
        return (int)total;
    }
}
