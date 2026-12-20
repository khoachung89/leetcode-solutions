public class Solution
{
    public int CountSubarrays(int[] nums, int k)
    {
        int pos = Array.IndexOf(nums, k);
        // balance = (# values > k) - (# values < k); k is the median iff balance is 0 or 1
        var count = new Dictionary<int, int> { [0] = 1 };
        int bal = 0;
        for (int i = pos - 1; i >= 0; i--)
        {
            bal += nums[i] > k ? 1 : -1;
            count[bal] = count.GetValueOrDefault(bal) + 1;
        }
        int ans = 0;
        bal = 0;
        for (int j = pos; j < nums.Length; j++)
        {
            if (j > pos) bal += nums[j] > k ? 1 : -1;
            ans += count.GetValueOrDefault(-bal) + count.GetValueOrDefault(1 - bal);
        }
        return ans;
    }
}
