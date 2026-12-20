public class Solution
{
    public long MinimumReplacement(int[] nums)
    {
        long ops = 0;
        long limit = nums[nums.Length - 1]; // every piece to the left must stay <= limit
        for (int i = nums.Length - 2; i >= 0; i--)
        {
            long x = nums[i];
            if (x <= limit)
            {
                limit = x;
                continue;
            }
            long parts = (x + limit - 1) / limit; // fewest pieces, each <= limit
            ops += parts - 1;
            limit = x / parts; // the largest possible smallest piece
        }
        return ops;
    }
}
