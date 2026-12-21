public class Solution
{
    public long MinInitialStrength(int[] monsters, int[][] boosts)
    {
        int n = monsters.Length;
        // Bonus at each index from a difference array over the boost ranges.
        var diff = new long[n + 1];
        foreach (var b in boosts)
        {
            diff[b[0]] += b[2];
            diff[b[1] + 1] -= b[2];
        }
        var bonus = new long[n];
        long run = 0;
        for (int i = 0; i < n; i++)
        {
            run += diff[i];
            bonus[i] = run;
        }
        // need = smallest strength in hand when monster i is met so that monsters i..n-1 all fall.
        // Beat monster i: strength >= monsters[i] - bonus[i]; then, if the next need is positive,
        // strength - monsters[i] must still cover it (a next need of 0 is covered by the clamp).
        long need = 0;
        for (int i = n - 1; i >= 0; i--)
        {
            long nxt = need > 0 ? need + monsters[i] : 0;
            need = Math.Max(0, Math.Max(monsters[i] - bonus[i], nxt));
        }
        return need;
    }
}
