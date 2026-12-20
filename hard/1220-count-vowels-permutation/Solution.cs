public class Solution
{
    public int CountVowelPermutation(int n)
    {
        const long MOD = 1_000_000_007;
        // number of valid strings of the current length ending in each vowel
        long a = 1, e = 1, i = 1, o = 1, u = 1;
        for (int step = 1; step < n; step++)
        {
            long na = (e + i + u) % MOD; // 'a' may follow 'e', 'i', 'u'
            long ne = (a + i) % MOD;     // 'e' may follow 'a', 'i'
            long ni = (e + o) % MOD;     // 'i' may follow 'e', 'o'
            long no = i;                 // 'o' may follow 'i'
            long nu = (i + o) % MOD;     // 'u' may follow 'i', 'o'
            a = na; e = ne; i = ni; o = no; u = nu;
        }
        return (int)((a + e + i + o + u) % MOD);
    }
}
