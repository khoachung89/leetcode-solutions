public class Solution
{
    public int WaysToMakeFair(int[] nums)
    {
        long evenTotal = 0, oddTotal = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            if (i % 2 == 0) evenTotal += nums[i]; else oddTotal += nums[i];
        }
        long leftEven = 0, leftOdd = 0; // sums of indices before i
        int count = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            int v = nums[i];
            // Elements after i shift left by one, so their parity flips.
            long rightEven = evenTotal - leftEven - (i % 2 == 0 ? v : 0);
            long rightOdd = oddTotal - leftOdd - (i % 2 == 1 ? v : 0);
            if (leftEven + rightOdd == leftOdd + rightEven) count++;
            if (i % 2 == 0) leftEven += v; else leftOdd += v;
        }
        return count;
    }
}
