public class Solution
{
    public int TotalHammingDistance(int[] nums)
    {
        int n = nums.Length;
        int total = 0;
        for (int bit = 0; bit < 32; bit++)
        {
            int ones = 0;
            foreach (int x in nums) ones += (x >> bit) & 1;
            total += ones * (n - ones); // each (one, zero) pair differs in this bit
        }
        return total;
    }
}
