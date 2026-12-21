public class Solution
{
    public long MaxAlternatingSum(int[] nums, int[][] swaps)
    {
        int n = nums.Length;
        var parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        int Find(int x)
        {
            while (parent[x] != x)
            {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            return x;
        }
        foreach (var sw in swaps)
        {
            int ra = Find(sw[0]), rb = Find(sw[1]);
            if (ra != rb) parent[ra] = rb;
        }
        // Inside a component the values can be arranged in any order,
        // so its even positions take its largest values.
        var values = new Dictionary<int, List<int>>();
        var evens = new Dictionary<int, int>();
        for (int i = 0; i < n; i++)
        {
            int r = Find(i);
            if (!values.ContainsKey(r)) values[r] = new List<int>();
            values[r].Add(nums[i]);
            if (i % 2 == 0) evens[r] = evens.GetValueOrDefault(r) + 1;
        }
        long total = 0;
        foreach (var (r, vals) in values)
        {
            vals.Sort((a, b) => b.CompareTo(a));
            int e = evens.GetValueOrDefault(r);
            for (int i = 0; i < vals.Count; i++) total += i < e ? vals[i] : -(long)vals[i];
        }
        return total;
    }
}
