public class Solution
{
    public int SumOfEncryptedInt(int[] nums)
    {
        int total = 0;
        foreach (int value in nums)
        {
            int x = value, biggest = 0, ones = 0;
            while (x > 0)
            {
                biggest = Math.Max(biggest, x % 10);
                ones = ones * 10 + 1; // 1, 11, 111, ...
                x /= 10;
            }
            total += biggest * ones;
        }
        return total;
    }
}
