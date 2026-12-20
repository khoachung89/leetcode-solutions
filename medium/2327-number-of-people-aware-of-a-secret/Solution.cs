public class Solution
{
    public int PeopleAwareOfSecret(int n, int delay, int forget)
    {
        const long MOD = 1_000_000_007;
        var learned = new long[n + 1]; // learned[d]: people who first hear the secret on day d
        learned[1] = 1;
        long sharing = 0; // people allowed to share today
        for (int day = 2; day <= n; day++)
        {
            if (day - delay >= 1) sharing += learned[day - delay]; // start sharing today
            if (day - forget >= 1) sharing -= learned[day - forget]; // forget today
            sharing = ((sharing % MOD) + MOD) % MOD;
            learned[day] = sharing;
        }
        long total = 0;
        for (int day = Math.Max(1, n - forget + 1); day <= n; day++) total = (total + learned[day]) % MOD;
        return (int)total;
    }
}
