public class Solution
{
    public int CountDominantElements(int[] nums)
    {
        int n = nums.Length, count = 0;
        for (int i = 0; i < n; i++)
        {
            int sum = 0, cnt = 0;
            if (i > 0) { sum += nums[i - 1]; cnt++; }
            if (i + 1 < n) { sum += nums[i + 1]; cnt++; }
            if (nums[i] * cnt >= sum) count++;
        }
        return count;
    }
}
