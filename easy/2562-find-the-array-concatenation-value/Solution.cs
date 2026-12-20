public class Solution
{
    public long FindTheArrayConcVal(int[] nums)
    {
        long total = 0;
        int i = 0, j = nums.Length - 1;
        while (i < j)
        {
            // Concatenate: shift nums[i] left by as many decimal digits as nums[j] has.
            long shift = 1;
            for (int x = nums[j]; x > 0; x /= 10) shift *= 10;
            total += nums[i] * shift + nums[j];
            i++;
            j--;
        }
        if (i == j) total += nums[i]; // the middle element stands alone
        return total;
    }
}
