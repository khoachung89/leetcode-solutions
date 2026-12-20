public class Solution
{
    public bool FindSubarrays(int[] nums)
    {
        var seen = new HashSet<long>(); // sums of length-2 windows already met
        for (int i = 1; i < nums.Length; i++)
        {
            long s = (long)nums[i - 1] + nums[i];
            if (!seen.Add(s)) return true;
        }
        return false;
    }
}
