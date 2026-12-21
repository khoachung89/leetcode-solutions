public class Solution
{
    public int CountStaircase(int[] nums)
    {
        int n = nums.Length;
        // Occurrence lists: pos[v] holds the indexes of v, idx[i] is i's place in its list.
        var pos = new Dictionary<int, List<int>>();
        var idx = new int[n];
        for (int i = 0; i < n; i++)
        {
            if (!pos.TryGetValue(nums[i], out var lst))
            {
                lst = new List<int>();
                pos[nums[i]] = lst;
            }
            idx[i] = lst.Count;
            lst.Add(i);
        }
        var nxt = new int[n]; // next index holding the same value
        for (int i = 0; i < n; i++)
        {
            var lst = pos[nums[i]];
            nxt[i] = idx[i] + 1 < lst.Count ? lst[idx[i] + 1] : -1;
        }

        // A staircase with k distinct values has length k(k+1)/2, so k <= bigK.
        int bigK = 1;
        while ((long)(bigK + 1) * (bigK + 2) / 2 <= n) bigK++;

        int inf = n + 1;
        var firsts = new List<int>(); // first occurrences of the distinct values at or after left, ascending
        int ans = 0;
        for (int left = n - 1; left >= 0; left--)
        {
            if (nxt[left] != -1) firsts.Remove(nxt[left]);
            firsts.Insert(0, left);
            if (firsts.Count > bigK + 1) firsts.RemoveAt(firsts.Count - 1);

            int maxLo = -1; // every rank-j value needs its j-th occurrence (from its first) by right
            int minHi = inf; // ... and its (j+1)-th occurrence after right
            for (int k = 1; k <= firsts.Count; k++)
            {
                long right = left + (long)k * (k + 1) / 2 - 1;
                if (right >= n) break;
                int p = firsts[k - 1];
                var occ = pos[nums[p]];
                int t = idx[p] + k - 1;
                if (t >= occ.Count) break; // the rank-k value can never reach k copies
                maxLo = Math.Max(maxLo, occ[t]);
                if (t + 1 < occ.Count) minHi = Math.Min(minHi, occ[t + 1]);
                if (minHi <= right) break; // some value already has too many copies
                if (maxLo <= right && (k == firsts.Count || firsts[k] > right)) ans++;
            }
        }
        return ans;
    }
}
