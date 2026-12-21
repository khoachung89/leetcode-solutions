public class Solution
{
    public int[] FindIndices(int[] nums, int indexDifference, int valueDifference)
    {
        int lo = 0, hi = 0; // indexes of the smallest / largest value among nums[0..j - indexDifference]
        for (int j = indexDifference; j < nums.Length; j++)
        {
            int i = j - indexDifference;
            if (nums[i] < nums[lo]) lo = i;
            if (nums[i] > nums[hi]) hi = i;
            if ((long)nums[j] - nums[lo] >= valueDifference) return new[] { lo, j };
            if ((long)nums[hi] - nums[j] >= valueDifference) return new[] { hi, j };
        }
        return new[] { -1, -1 };
    }
}
