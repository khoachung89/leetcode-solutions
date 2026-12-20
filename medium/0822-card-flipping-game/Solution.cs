public class Solution
{
    public int Flipgame(int[] fronts, int[] backs)
    {
        // A number printed on both sides of one card is always face up: never good.
        var both = new HashSet<int>();
        for (int i = 0; i < fronts.Length; i++) if (fronts[i] == backs[i]) both.Add(fronts[i]);
        int best = 0;
        foreach (int x in fronts.Concat(backs))
        {
            if (!both.Contains(x) && (best == 0 || x < best)) best = x;
        }
        return best;
    }
}
