public class Solution
{
    public int[] NumMovesStonesII(int[] stones)
    {
        var s = (int[])stones.Clone();
        Array.Sort(s);
        int n = s.Length;
        // Max: the first move gives up one end gap; afterwards every empty slot can be used once.
        int most = Math.Max(s[n - 1] - s[1], s[n - 2] - s[0]) - (n - 2);
        // Min: slide a window of width n and count the stones already inside it.
        int least = n;
        int i = 0;
        for (int j = 0; j < n; j++)
        {
            while (s[j] - s[i] + 1 > n) i++;
            int inside = j - i + 1;
            if (inside == n - 1 && s[j] - s[i] + 1 == n - 1)
            {
                // n-1 stones packed tightly and one far away: needs 2 moves, not 1.
                least = Math.Min(least, 2);
            }
            else
            {
                least = Math.Min(least, n - inside);
            }
        }
        return new[] { least, most };
    }
}
