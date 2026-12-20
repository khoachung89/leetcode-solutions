public class Solution
{
    public IList<int> CountSmaller(int[] nums)
    {
        // Compress values to ranks 1..m so a Fenwick tree can count them.
        var sorted = nums.Distinct().OrderBy(v => v).ToArray();
        var rank = new Dictionary<int, int>();
        for (int i = 0; i < sorted.Length; i++) rank[sorted[i]] = i + 1;
        int m = sorted.Length;
        var tree = new int[m + 1]; // tree counts the values already seen (to the right)

        var result = new int[nums.Length];
        for (int i = nums.Length - 1; i >= 0; i--) // walk from the right
        {
            int r = rank[nums[i]];
            int total = 0;
            for (int j = r - 1; j > 0; j -= j & -j) total += tree[j]; // strictly smaller values seen so far
            result[i] = total;
            for (int j = r; j <= m; j += j & -j) tree[j]++;
        }
        return result;
    }
}
