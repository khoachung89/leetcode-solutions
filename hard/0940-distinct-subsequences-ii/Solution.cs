public class Solution
{
    public int DistinctSubseqII(string s)
    {
        const long MOD = 1_000_000_007;
        var end = new long[26]; // end[c] = distinct non-empty subsequences ending with letter c
        long total = 0; // sum of end[]
        foreach (char ch in s)
        {
            int c = ch - 'a';
            // every distinct subsequence so far (plus the empty one) extended by ch
            long added = (total + 1) % MOD;
            total = ((total - end[c] + added) % MOD + MOD) % MOD;
            end[c] = added;
        }
        return (int)total;
    }
}
