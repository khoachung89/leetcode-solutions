public class Solution
{
    public int GetMinDistance(int[] nums, int target, int start)
    {
        // Walk outwards from start: the first match found is the closest.
        int n = nums.Length;
        for (int d = 0; d < n; d++)
        {
            if (start - d >= 0 && nums[start - d] == target) return d;
            if (start + d < n && nums[start + d] == target) return d;
        }
        return -1;
    }
}
