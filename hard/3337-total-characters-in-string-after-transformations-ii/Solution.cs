public class Solution
{
    private const long MOD = 1_000_000_007;

    private static long[,] MatMul(long[,] a, long[,] b)
    {
        var res = new long[26, 26];
        for (int i = 0; i < 26; i++)
            for (int k = 0; k < 26; k++)
            {
                long x = a[i, k];
                if (x == 0) continue;
                for (int j = 0; j < 26; j++) res[i, j] = (res[i, j] + x * b[k, j]) % MOD;
            }
        return res;
    }

    public int LengthAfterTransformations(string s, int t, IList<int> nums)
    {
        // m[c, d] = 1 when one transformation of letter c produces letter d
        var m = new long[26, 26];
        for (int c = 0; c < 26; c++)
            for (int step = 1; step <= nums[c]; step++) m[c, (c + step) % 26]++;
        var vec = new long[26];
        foreach (char ch in s) vec[ch - 'a']++;
        // row vector times m^t, by binary exponentiation
        while (t > 0)
        {
            if ((t & 1) == 1)
            {
                var nv = new long[26];
                for (int k = 0; k < 26; k++)
                {
                    if (vec[k] == 0) continue;
                    for (int j = 0; j < 26; j++) nv[j] = (nv[j] + vec[k] * m[k, j]) % MOD;
                }
                vec = nv;
            }
            t >>= 1;
            if (t > 0) m = MatMul(m, m);
        }
        long total = 0;
        foreach (long v in vec) total = (total + v) % MOD;
        return (int)total;
    }
}
