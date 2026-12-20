public class Solution
{
    public int[] TopKFrequent(int[] nums, int k)
    {
        var count = new Dictionary<int, int>();
        foreach (int x in nums) count[x] = count.GetValueOrDefault(x) + 1;
        // buckets[f] = values that appear exactly f times (f is at most nums.Length).
        var buckets = new List<int>[nums.Length + 1];
        foreach (var (x, f) in count) (buckets[f] ??= new List<int>()).Add(x);
        var ans = new List<int>(k);
        for (int f = nums.Length; f > 0; f--) // highest frequency first
        {
            if (buckets[f] == null) continue;
            foreach (int x in buckets[f])
            {
                ans.Add(x);
                if (ans.Count == k) return ans.ToArray();
            }
        }
        return ans.ToArray();
    }
}
