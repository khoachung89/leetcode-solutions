public class Solution
{
    public int CountValidSelections(int[] nums)
    {
        int total = 0;
        foreach (int x in nums) total += x;
        int left = 0, ans = 0;
        foreach (int x in nums)
        {
            if (x == 0)
            {
                int right = total - left;
                if (left == right) ans += 2; // either direction works
                else if (Math.Abs(left - right) == 1) ans += 1; // only toward the larger side
            }
            left += x;
        }
        return ans;
    }
}
