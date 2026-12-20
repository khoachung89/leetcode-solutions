public class Solution
{
    public int[] PivotArray(int[] nums, int pivot)
    {
        int n = nums.Length;
        var result = new int[n];
        Array.Fill(result, pivot); // the middle block is all pivot
        int lo = 0, hi = n - 1;
        // Smaller values fill from the front reading left to right;
        // larger values fill from the back reading right to left. Both keep order.
        for (int i = 0; i < n; i++)
        {
            if (nums[i] < pivot) result[lo++] = nums[i];
            int j = n - 1 - i;
            if (nums[j] > pivot) result[hi--] = nums[j];
        }
        return result;
    }
}
