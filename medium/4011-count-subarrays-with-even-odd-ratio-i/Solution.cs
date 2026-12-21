public class Solution
{
    public int CountRatioSubarrays(int[] nums, int a, int b)
    {
        // x / y <= a / b with y > 0  <=>  b * x - a * y <= 0 (an all-even subarray gives b * x > 0,
        // so the y > 0 condition is automatic). Give an even element weight +b and an odd one -a;
        // a subarray is valid exactly when its weight sum is <= 0, i.e. P[j] <= P[i] for prefix
        // sums with i < j. Count those pairs with a Fenwick tree over the sorted prefix values.
        int n = nums.Length;
        var prefix = new long[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + (nums[i] % 2 == 0 ? b : -(long)a);
        var sorted = prefix.Distinct().OrderBy(x => x).ToArray();
        int m = sorted.Length;
        var tree = new int[m + 1];
        long total = 0;
        int inserted = 0;
        foreach (long p in prefix)
        {
            int r = Array.BinarySearch(sorted, p); // number of distinct values below p
            int less = 0;
            for (int k = r; k > 0; k -= k & -k) less += tree[k];
            total += inserted - less;
            for (int k = r + 1; k <= m; k += k & -k) tree[k]++;
            inserted++;
        }
        return (int)total;
    }
}
