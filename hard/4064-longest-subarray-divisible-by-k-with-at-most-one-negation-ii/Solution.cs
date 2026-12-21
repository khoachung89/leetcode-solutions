public class Solution
{
    public int LongestSubarray(int[] nums, int k)
    {
        int n = nums.Length;
        var first = new int[k];
        var last = new int[k];
        Array.Fill(first, -1);
        Array.Fill(last, -1);
        first[0] = last[0] = 0;
        int p = 0;
        for (int i = 0; i < n; i++)
        {
            p = Mod(p + (long)nums[i], k);
            if (first[p] < 0) first[p] = i + 1;
            last[p] = i + 1;
        }

        int best = 0;
        var order = new List<int>();
        for (int v = 0; v < k; v++)
        {
            if (first[v] < 0) continue;
            best = Math.Max(best, last[v] - first[v]); // no negation
            order.Add(v);
        }
        order.Sort((x, y) => first[x].CompareTo(first[y]));

        var groups = new Dictionary<int, List<int>>(); // c = 2x mod k -> positions
        for (int i = 0; i < n; i++)
        {
            int c = Mod(2L * nums[i], k);
            if (!groups.TryGetValue(c, out var list)) groups[c] = list = new List<int>();
            list.Add(i);
        }

        foreach (var (c, pos) in groups)
        {
            int j = 0;
            foreach (int v in order)
            {
                int f = first[v];
                if (n - f <= best) break;
                while (j < pos.Count && pos[j] < f) j++;
                if (j == pos.Count) break;
                int e = last[(v + c) % k];
                if (e > pos[j] && e - f > best) best = e - f;
            }
        }
        return best;
    }

    private static int Mod(long x, int k) => (int)(((x % k) + k) % k);
}
