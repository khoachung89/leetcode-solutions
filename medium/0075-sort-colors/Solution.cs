public class Solution
{
    public void SortColors(int[] nums)
    {
        // nums[0..low) are 0s, nums[low..mid) are 1s, nums(high..] are 2s, nums[mid..high] unknown
        int low = 0, mid = 0, high = nums.Length - 1;
        while (mid <= high)
        {
            if (nums[mid] == 0)
            {
                (nums[low], nums[mid]) = (nums[mid], nums[low]);
                low++;
                mid++;
            }
            else if (nums[mid] == 1)
            {
                mid++;
            }
            else
            {
                (nums[mid], nums[high]) = (nums[high], nums[mid]);
                high--; // the swapped-in value is unknown, so mid stays
            }
        }
    }
}
