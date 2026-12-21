public class Solution
{
    public int MissingInteger(int[] nums)
    {
        int total = nums[0];
        int i = 1;
        while (i < nums.Length && nums[i] == nums[i - 1] + 1) total += nums[i++];
        var present = new HashSet<int>(nums);
        while (present.Contains(total)) total++;
        return total;
    }
}
