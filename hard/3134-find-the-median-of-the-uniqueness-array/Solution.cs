public class Solution
{
    public int MedianOfUniquenessArray(int[] nums)
    {
        int n = nums.Length;
        long total = (long)n * (n + 1) / 2;
        long need = (total + 1) / 2; // rank of the (lower) median

        // number of subarrays with at most k distinct values (sliding window)
        long AtMost(int k)
        {
            var count = new Dictionary<int, int>();
            int left = 0;
            long res = 0;
            for (int right = 0; right < n; right++)
            {
                count[nums[right]] = count.GetValueOrDefault(nums[right]) + 1;
                while (count.Count > k)
                {
                    int w = nums[left++];
                    if (--count[w] == 0) count.Remove(w);
                }
                res += right - left + 1;
            }
            return res;
        }

        int lo = 1, hi = nums.Distinct().Count();
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (AtMost(mid) >= need) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
