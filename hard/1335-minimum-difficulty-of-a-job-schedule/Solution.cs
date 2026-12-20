public class Solution
{
    public int MinDifficulty(int[] jobDifficulty, int d)
    {
        int n = jobDifficulty.Length;
        if (n < d) return -1;
        const int Inf = int.MaxValue / 2;
        var prev = new int[n + 1];
        Array.Fill(prev, Inf);
        prev[0] = 0;
        for (int day = 1; day <= d; day++)
        {
            var cur = new int[n + 1];
            Array.Fill(cur, Inf);
            for (int i = day; i <= n - (d - day); i++)
            {
                int hardest = 0;
                for (int p = i - 1; p >= day - 1; p--)
                {
                    hardest = Math.Max(hardest, jobDifficulty[p]);
                    if (prev[p] + hardest < cur[i]) cur[i] = prev[p] + hardest;
                }
            }
            prev = cur;
        }
        return prev[n];
    }
}
