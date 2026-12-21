public class Solution
{
    public int LengthAfterTransformations(string s, int t)
    {
        const long MOD = 1_000_000_007;
        var cnt = new long[26];
        foreach (char ch in s) cnt[ch - 'a']++;
        for (int step = 0; step < t; step++)
        {
            var nxt = new long[26];
            for (int c = 0; c < 25; c++) nxt[c + 1] = cnt[c]; // every letter but 'z' moves one step up
            long z = cnt[25]; // each 'z' becomes "ab"
            nxt[0] = z;
            nxt[1] = (nxt[1] + z) % MOD;
            cnt = nxt;
        }
        long total = 0;
        foreach (long v in cnt) total = (total + v) % MOD;
        return (int)total;
    }
}
