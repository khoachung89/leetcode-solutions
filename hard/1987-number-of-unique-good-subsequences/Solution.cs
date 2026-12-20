public class Solution
{
    public int NumberOfUniqueGoodSubsequences(string binary)
    {
        const long MOD = 1_000_000_007;
        // end0 / end1: distinct subsequences that start with '1' and end with '0' / '1'
        long end0 = 0, end1 = 0, hasZero = 0;
        foreach (char c in binary)
        {
            if (c == '1')
            {
                end1 = (end0 + end1 + 1) % MOD; // append '1' to every one, plus "1" itself
            }
            else
            {
                end0 = (end0 + end1) % MOD;
                hasZero = 1;
            }
        }
        return (int)((end0 + end1 + hasZero) % MOD);
    }
}
