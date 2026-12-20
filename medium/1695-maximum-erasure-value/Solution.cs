public class Solution
{
    public int MaximumUniqueSubarray(int[] nums)
    {
        var seen = new HashSet<int>();
        int left = 0, windowSum = 0, best = 0;
        foreach (int x in nums)
        {
            // Shrink from the left until x is no longer inside the window.
            while (seen.Contains(x))
            {
                seen.Remove(nums[left]);
                windowSum -= nums[left];
                left++;
            }
            seen.Add(x);
            windowSum += x;
            best = Math.Max(best, windowSum);
        }
        return best;
    }
}
