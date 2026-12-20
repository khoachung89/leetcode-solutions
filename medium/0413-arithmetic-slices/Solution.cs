public class Solution
{
    public int NumberOfArithmeticSlices(int[] nums)
    {
        int total = 0;
        int endingHere = 0; // arithmetic slices that end at the current index
        for (int i = 2; i < nums.Length; i++)
        {
            if ((long)nums[i] - nums[i - 1] == (long)nums[i - 1] - nums[i - 2])
            {
                endingHere++;
                total += endingHere;
            }
            else
            {
                endingHere = 0;
            }
        }
        return total;
    }
}
