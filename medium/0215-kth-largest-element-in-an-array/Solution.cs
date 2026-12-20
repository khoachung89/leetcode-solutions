public class Solution
{
    public int FindKthLargest(int[] nums, int k)
    {
        int target = nums.Length - k; // index of the answer in ascending order
        int lo = 0, hi = nums.Length - 1;
        while (true)
        {
            int pivot = nums[Random.Shared.Next(lo, hi + 1)];
            // three-way partition of nums[lo..hi]: < pivot | == pivot | > pivot
            int lt = lo, i = lo, gt = hi;
            while (i <= gt)
            {
                if (nums[i] < pivot)
                {
                    (nums[lt], nums[i]) = (nums[i], nums[lt]);
                    lt++;
                    i++;
                }
                else if (nums[i] > pivot)
                {
                    (nums[i], nums[gt]) = (nums[gt], nums[i]);
                    gt--;
                }
                else
                {
                    i++;
                }
            }
            if (target < lt) hi = lt - 1;
            else if (target > gt) lo = gt + 1;
            else return pivot;
        }
    }
}
