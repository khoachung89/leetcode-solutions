public class Solution
{
    public bool CanSplitArray(IList<int> nums, int m)
    {
        // Arrays of length 1 or 2 always split into single elements.
        if (nums.Count <= 2) return true;
        // Otherwise some adjacent pair must survive as the last piece of length 2.
        for (int i = 0; i + 1 < nums.Count; i++)
            if (nums[i] + nums[i + 1] >= m) return true;
        return false;
    }
}
