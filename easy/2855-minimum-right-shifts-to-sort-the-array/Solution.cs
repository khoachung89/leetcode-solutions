public class Solution
{
    public int MinimumRightShifts(IList<int> nums)
    {
        int n = nums.Count;
        int drop = -1; // index i where nums[i] > nums[i + 1]
        for (int i = 0; i + 1 < n; i++)
        {
            if (nums[i] > nums[i + 1])
            {
                if (drop != -1) return -1; // two descents: not a rotation of a sorted array
                drop = i;
            }
        }
        if (drop == -1) return 0;
        // The tail after the drop must fit before the head.
        if (nums[n - 1] > nums[0]) return -1;
        return n - 1 - drop;
    }
}
