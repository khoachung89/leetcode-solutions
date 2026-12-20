public class Solution
{
    public int MinSessions(int[] tasks, int sessionTime)
    {
        int n = tasks.Length;
        int full = 1 << n;
        // cnt[mask], used[mask]: sessions opened and time used in the last one,
        // minimal lexicographically over all orders of the tasks in mask
        var cnt = new int[full];
        var used = new int[full];
        Array.Fill(cnt, n + 1);
        cnt[0] = 1;
        for (int mask = 0; mask < full; mask++)
        {
            if (cnt[mask] > n) continue;
            for (int i = 0; i < n; i++)
            {
                if (((mask >> i) & 1) != 0) continue;
                int t = tasks[i];
                int c = cnt[mask], u = used[mask] + t;
                if (u > sessionTime)
                {
                    c++;
                    u = t;
                }
                int nm = mask | (1 << i);
                if (c < cnt[nm] || (c == cnt[nm] && u < used[nm]))
                {
                    cnt[nm] = c;
                    used[nm] = u;
                }
            }
        }
        return cnt[full - 1];
    }
}
