public class Solution
{
    public int[] SubarrayMajority(int[] nums, int[][] queries)
    {
        int n = nums.Length;
        // compress values; ids are ordered like the values, so a smaller id is a smaller value
        int[] vals = nums.Distinct().OrderBy(v => v).ToArray();
        var rank = new Dictionary<int, int>();
        for (int i = 0; i < vals.Length; i++) rank[vals[i]] = i;
        int[] a = nums.Select(x => rank[x]).ToArray();
        var cnt = new int[vals.Length];
        int size = Math.Max(1, (int)Math.Sqrt(n));
        var ans = new int[queries.Length];
        var groups = new Dictionary<int, List<int>>();

        for (int qi = 0; qi < queries.Length; qi++)
        {
            int l = queries[qi][0], r = queries[qi][1], t = queries[qi][2];
            if (l / size == r / size)
            {
                // short query: count directly
                int bc = 0, bv = -1;
                for (int i = l; i <= r; i++)
                {
                    int x = a[i];
                    cnt[x]++;
                    if (cnt[x] > bc || (cnt[x] == bc && x < bv)) { bc = cnt[x]; bv = x; }
                }
                for (int i = l; i <= r; i++) cnt[a[i]]--;
                ans[qi] = bc >= t ? vals[bv] : -1;
            }
            else
            {
                int b = l / size;
                if (!groups.TryGetValue(b, out var list)) groups[b] = list = new List<int>();
                list.Add(qi);
            }
        }

        // rollback Mo: queries sharing a left block, sorted by right end
        foreach (var (b, qs) in groups)
        {
            qs.Sort((p, q) => queries[p][1].CompareTo(queries[q][1]));
            int blockEnd = Math.Min(n, (b + 1) * size); // first index after the block
            int r = blockEnd - 1;
            int bc = 0, bv = -1;
            foreach (int qi in qs)
            {
                int l = queries[qi][0], qr = queries[qi][1], t = queries[qi][2];
                while (r < qr)
                {
                    r++;
                    int x = a[r];
                    cnt[x]++;
                    if (cnt[x] > bc || (cnt[x] == bc && x < bv)) { bc = cnt[x]; bv = x; }
                }
                // add the left part temporarily
                int sc = bc, sv = bv;
                for (int i = l; i < blockEnd; i++)
                {
                    int x = a[i];
                    cnt[x]++;
                    if (cnt[x] > sc || (cnt[x] == sc && x < sv)) { sc = cnt[x]; sv = x; }
                }
                ans[qi] = sc >= t ? vals[sv] : -1;
                for (int i = l; i < blockEnd; i++) cnt[a[i]]--;
            }
            for (int i = blockEnd; i <= r; i++) cnt[a[i]]--;
        }
        return ans;
    }
}
