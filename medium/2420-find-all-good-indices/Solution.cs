public class Solution
{
    public IList<int> GoodIndices(int[] nums, int k)
    {
        int n = nums.Length;
        // dec[i]: length of the non-increasing run that ends at i
        var dec = new int[n];
        for (int i = 0; i < n; i++) dec[i] = i > 0 && nums[i] <= nums[i - 1] ? dec[i - 1] + 1 : 1;
        // inc[i]: length of the non-decreasing run that starts at i
        var inc = new int[n];
        for (int i = n - 1; i >= 0; i--) inc[i] = i < n - 1 && nums[i] <= nums[i + 1] ? inc[i + 1] + 1 : 1;
        var result = new List<int>();
        for (int i = k; i < n - k; i++)
        {
            if (dec[i - 1] >= k && inc[i + 1] >= k) result.Add(i);
        }
        return result;
    }
}
