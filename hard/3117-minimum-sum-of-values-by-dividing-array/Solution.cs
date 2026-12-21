public class Solution
{
    public int MinimumValueSum(int[] nums, int[] andValues)
    {
        int m = andValues.Length;
        const int Fresh = -1; // all bits set: the open piece has no elements yet
        // cur[j]: AND of the open piece j -> smallest sum of the closed pieces' last values
        var cur = new Dictionary<int, int>[m + 1];
        for (int j = 0; j <= m; j++) cur[j] = new Dictionary<int, int>();
        cur[0][Fresh] = 0;
        foreach (int x in nums)
        {
            var nxt = new Dictionary<int, int>[m + 1];
            for (int j = 0; j <= m; j++) nxt[j] = new Dictionary<int, int>();
            for (int j = 0; j < m; j++)
            {
                int t = andValues[j];
                foreach (var (a, cost) in cur[j])
                {
                    int na = a & x;
                    if ((na & t) != t) continue; // a needed bit is gone for good
                    if (!nxt[j].TryGetValue(na, out int keep) || cost < keep) nxt[j][na] = cost;
                    if (na == t && (!nxt[j + 1].TryGetValue(Fresh, out int closed) || cost + x < closed))
                        nxt[j + 1][Fresh] = cost + x;
                }
            }
            cur = nxt;
        }
        return cur[m].TryGetValue(Fresh, out int ans) ? ans : -1;
    }
}
