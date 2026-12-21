public class Solution
{
    private int m;
    private int log;
    private int[] tree = Array.Empty<int>(); // Fenwick tree: how many values of each rank are in the set

    private void Add(int i)
    {
        for (; i <= m; i += i & -i) tree[i]++;
    }

    private int Prefix(int i)
    {
        int s = 0;
        for (; i > 0; i -= i & -i) s += tree[i];
        return s;
    }

    private int Kth(int k)
    {
        // Smallest rank whose prefix count reaches k (binary lifting).
        int pos = 0;
        for (int step = log; step > 0; step >>= 1)
        {
            if (pos + step <= m && tree[pos + step] < k)
            {
                pos += step;
                k -= tree[pos];
            }
        }
        return pos + 1;
    }

    public int MinAbsoluteDifference(IList<int> nums, int x)
    {
        if (x == 0) return 0;
        var vals = nums.Distinct().OrderBy(v => v).ToArray();
        var rank = new Dictionary<int, int>();
        for (int i = 0; i < vals.Length; i++) rank[vals[i]] = i + 1; // 1-based ranks
        m = vals.Length;
        tree = new int[m + 1];
        log = 1;
        while (log * 2 <= m) log *= 2;
        long best = long.MaxValue;
        int size = 0;
        for (int j = x; j < nums.Count; j++)
        {
            Add(rank[nums[j - x]]); // every index <= j - x is now allowed
            size++;
            int below = Prefix(rank[nums[j]]); // inserted values <= nums[j]
            if (below > 0) best = Math.Min(best, (long)nums[j] - vals[Kth(below) - 1]);
            if (below < size) best = Math.Min(best, (long)vals[Kth(below + 1) - 1] - nums[j]); // some inserted value is above nums[j]
            if (best == 0) break;
        }
        return (int)best;
    }
}
