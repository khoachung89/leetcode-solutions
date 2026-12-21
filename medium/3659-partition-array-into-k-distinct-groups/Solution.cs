public class Solution
{
    public bool PartitionArray(int[] nums, int k)
    {
        int n = nums.Length;
        if (n % k != 0) return false;
        int groups = n / k;
        var cnt = new Dictionary<int, int>();
        foreach (int x in nums)
        {
            cnt.TryGetValue(x, out int c);
            if (++c > groups) return false; // a value may appear at most once per group
            cnt[x] = c;
        }
        return true;
    }
}
