public class Solution
{
    public int MakeArrayIncreasing(int[] arr1, int[] arr2)
    {
        int[] pool = arr2.Distinct().OrderBy(v => v).ToArray();
        // dp: value of the last element so far -> fewest replacements to get there
        var dp = new Dictionary<int, int> { [-1] = 0 };
        foreach (int a in arr1)
        {
            var nxt = new Dictionary<int, int>();
            foreach (var (last, cost) in dp)
            {
                if (a > last) Relax(nxt, a, cost); // keep a
                int k = FirstAbove(pool, last);
                if (k < pool.Length) Relax(nxt, pool[k], cost + 1); // replace a
            }
            if (nxt.Count == 0) return -1;
            dp = nxt;
        }
        return dp.Values.Min();
    }

    private static void Relax(Dictionary<int, int> map, int v, int c)
    {
        if (!map.TryGetValue(v, out int old) || c < old) map[v] = c;
    }

    private static int FirstAbove(int[] pool, int v)
    {
        int lo = 0, hi = pool.Length;
        while (lo < hi)
        {
            int mid = (lo + hi) >> 1;
            if (pool[mid] <= v) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}
