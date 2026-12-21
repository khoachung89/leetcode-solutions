public class Solution
{
    public int MaximizeSquareArea(int m, int n, int[] hFences, int[] vFences)
    {
        const long MOD = 1_000_000_007;
        var horizontal = Gaps(hFences, m);
        long best = 0;
        foreach (int g in Gaps(vFences, n))
            if (g > best && horizontal.Contains(g)) best = g;
        if (best == 0) return -1;
        return (int)(best % MOD * (best % MOD) % MOD);
    }

    private static HashSet<int> Gaps(int[] fences, int last)
    {
        var pos = new List<int>(fences) { 1, last };
        pos.Sort();
        var set = new HashSet<int>();
        for (int i = 0; i < pos.Count; i++)
            for (int j = i + 1; j < pos.Count; j++) set.Add(pos[j] - pos[i]);
        return set;
    }
}
