public class Solution
{
    private const int Mod = 1_000_000_007;

    // Creature c beats creature (c + 2) % 3: F beats E, W beats F, E beats W.
    private static int Score(int bob, int alice)
    {
        if (bob == alice) return 0;
        return (bob + 2) % 3 == alice ? 1 : -1;
    }

    private static int Idx(char ch) => ch == 'F' ? 0 : ch == 'W' ? 1 : 2;

    public int CountWinningSequences(string s)
    {
        int n = s.Length;
        int off = n; // diff = Bob's points - Alice's points, stored at index diff + n
        int size = 2 * n + 1;
        // dp[c][d]: Bob sequences so far that end with creature c and have diff d - n.
        var dp = new long[3][];
        for (int c = 0; c < 3; c++) dp[c] = new long[size];
        int a = Idx(s[0]);
        for (int c = 0; c < 3; c++) dp[c][off + Score(c, a)] = 1;
        var total = new long[size];
        for (int i = 1; i < n; i++)
        {
            a = Idx(s[i]);
            for (int d = 0; d < size; d++) total[d] = dp[0][d] + dp[1][d] + dp[2][d];
            var next = new long[3][];
            for (int c = 0; c < 3; c++)
            {
                next[c] = new long[size];
                int shift = Score(c, a);
                int lo = Math.Max(0, -shift), hi = Math.Min(size, size - shift);
                for (int d = lo; d < hi; d++)
                {
                    long v = total[d] - dp[c][d]; // previous creature must differ from c
                    if (v != 0) next[c][d + shift] = v % Mod;
                }
            }
            dp = next;
        }
        long ans = 0;
        for (int c = 0; c < 3; c++)
            for (int d = off + 1; d < size; d++) ans = (ans + dp[c][d]) % Mod;
        return (int)ans;
    }
}
