public class Solution
{
    public int MinimumIndex(IList<int> nums)
    {
        // Boyer-Moore vote finds the dominant value
        int candidate = 0, votes = 0;
        foreach (int x in nums)
        {
            if (votes == 0) candidate = x;
            votes += x == candidate ? 1 : -1;
        }
        int total = 0;
        foreach (int x in nums) if (x == candidate) total++;
        int n = nums.Count;
        int left = 0;
        for (int i = 0; i < n - 1; i++)
        {
            if (nums[i] == candidate) left++;
            int right = total - left;
            if (left * 2 > i + 1 && right * 2 > n - i - 1) return i;
        }
        return -1;
    }
}
