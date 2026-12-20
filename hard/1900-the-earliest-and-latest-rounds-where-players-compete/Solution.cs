public class Solution
{
    private readonly Dictionary<int, (int Early, int Late)> memo = new();

    public int[] EarliestAndLatest(int n, int firstPlayer, int secondPlayer)
    {
        var (e, l) = Solve(n, firstPlayer - 1, secondPlayer - 1);
        return new[] { e, l };
    }

    // a < b are 0-based positions of the two best players among n
    private (int Early, int Late) Solve(int n, int a, int b)
    {
        if (a + b == n - 1) return (1, 1); // they face each other this round
        int key = (n * 32 + a) * 32 + b;
        if (memo.TryGetValue(key, out var cached)) return cached;
        int pairs = n / 2;
        int earliest = int.MaxValue, latest = 0;
        for (int mask = 0; mask < 1 << pairs; mask++)
        {
            int newA = 0, newB = 0;
            bool valid = true;
            for (int i = 0; i < pairs; i++)
            {
                int lo = i, hi = n - 1 - i;
                bool lowWins = ((mask >> i) & 1) == 1;
                // the two best players always win their matches
                if ((lo == a || lo == b) && !lowWins) { valid = false; break; }
                if ((hi == a || hi == b) && lowWins) { valid = false; break; }
                int w = lowWins ? lo : hi;
                if (w < a) newA++;
                if (w < b) newB++;
            }
            if (!valid) continue;
            if (n % 2 == 1) // the middle player advances without playing
            {
                int mid = n / 2;
                if (mid < a) newA++;
                if (mid < b) newB++;
            }
            var (e, l) = Solve((n + 1) / 2, newA, newB);
            earliest = Math.Min(earliest, e + 1);
            latest = Math.Max(latest, l + 1);
        }
        memo[key] = (earliest, latest);
        return (earliest, latest);
    }
}
