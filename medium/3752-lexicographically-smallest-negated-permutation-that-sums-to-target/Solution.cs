public class Solution
{
    public int[] LexSmallestNegatedPerm(int n, long target)
    {
        long total = (long)n * (n + 1) / 2;
        long diff = total - target;
        // Negating a set N changes the sum by -2 * sum(N), so sum(N) must be diff / 2.
        if (diff < 0 || diff > 2 * total || diff % 2 != 0) return new int[0];
        long rem = diff / 2;
        var negated = new bool[n + 1];
        var res = new List<int>(n);
        // Take the largest values first: each step makes the next element as small as possible.
        for (int v = n; v >= 1 && rem > 0; v--)
        {
            if (v <= rem)
            {
                negated[v] = true;
                res.Add(-v);
                rem -= v;
            }
        }
        for (int v = 1; v <= n; v++) if (!negated[v]) res.Add(v);
        return res.ToArray();
    }
}
