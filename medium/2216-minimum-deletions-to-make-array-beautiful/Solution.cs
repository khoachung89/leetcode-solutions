public class Solution
{
    public int MinDeletion(int[] nums)
    {
        int n = nums.Length, deleted = 0;
        for (int i = 0; i + 1 < n; i++)
        {
            // i - deleted is the index this element would take in the kept array.
            if ((i - deleted) % 2 == 0 && nums[i] == nums[i + 1]) deleted++;
        }
        if ((n - deleted) % 2 == 1) deleted++; // kept length must be even
        return deleted;
    }
}
