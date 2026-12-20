public class Solution
{
    public int KnightDialer(int n)
    {
        const long MOD = 1_000_000_007;
        // moves[d] = digits a knight can jump to from digit d on the phone pad
        int[][] moves =
        {
            new[] { 4, 6 }, new[] { 6, 8 }, new[] { 7, 9 }, new[] { 4, 8 }, new[] { 0, 3, 9 },
            new int[0], new[] { 0, 1, 7 }, new[] { 2, 6 }, new[] { 1, 3 }, new[] { 2, 4 }
        };
        var ways = new long[10]; // numbers of length 1 ending at each digit
        Array.Fill(ways, 1L);
        for (int step = 1; step < n; step++)
        {
            var next = new long[10];
            for (int d = 0; d < 10; d++)
                foreach (int e in moves[d]) next[e] = (next[e] + ways[d]) % MOD;
            ways = next;
        }
        return (int)(ways.Sum() % MOD);
    }
}
