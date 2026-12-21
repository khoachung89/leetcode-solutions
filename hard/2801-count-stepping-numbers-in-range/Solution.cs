public class Solution
{
    private const int Mod = 1_000_000_007;

    public int CountSteppingNumbers(string low, string high)
    {
        long ans = (long)CountUpTo(high) - CountUpTo(low) + IsStepping(low);
        return (int)(((ans % Mod) + Mod) % Mod);
    }

    private static int CountUpTo(string s)
    {
        // state index = prev * 4 + tight * 2 + started; prev 10 means "no digit yet"
        var cur = new long[44];
        cur[10 * 4 + 2] = 1;
        foreach (char ch in s)
        {
            int limitDigit = ch - '0';
            var nxt = new long[44];
            for (int state = 0; state < 44; state++)
            {
                long c = cur[state];
                if (c == 0) continue;
                int prev = state / 4, tight = (state / 2) % 2, started = state % 2;
                int top = tight == 1 ? limitDigit : 9;
                for (int d = 0; d <= top; d++)
                {
                    int nt = tight == 1 && d == top ? 1 : 0;
                    int ns;
                    if (started == 0 && d == 0) ns = 10 * 4 + nt * 2;
                    else if (started == 1 && Math.Abs(d - prev) != 1) continue;
                    else ns = d * 4 + nt * 2 + 1;
                    nxt[ns] = (nxt[ns] + c) % Mod;
                }
            }
            cur = nxt;
        }
        long total = 0;
        for (int st = 1; st < 44; st += 2) total = (total + cur[st]) % Mod;
        return (int)total;
    }

    private static int IsStepping(string s)
    {
        for (int i = 1; i < s.Length; i++)
            if (Math.Abs(s[i] - s[i - 1]) != 1) return 0;
        return 1;
    }
}
