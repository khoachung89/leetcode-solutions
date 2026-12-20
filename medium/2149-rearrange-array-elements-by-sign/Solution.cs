public class Solution
{
    public int[] RearrangeArray(int[] nums)
    {
        var result = new int[nums.Length];
        int pos = 0, neg = 1; // next even slot for a positive, next odd slot for a negative
        foreach (int x in nums)
        {
            if (x > 0)
            {
                result[pos] = x;
                pos += 2;
            }
            else
            {
                result[neg] = x;
                neg += 2;
            }
        }
        return result;
    }
}
