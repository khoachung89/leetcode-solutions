public class Solution
{
    public int[] SortJumbled(int[] mapping, int[] nums)
    {
        long Mapped(int x)
        {
            if (x == 0) return mapping[0];
            long value = 0, place = 1;
            while (x > 0) // rebuild the number digit by digit, lowest first
            {
                value += mapping[x % 10] * place;
                place *= 10;
                x /= 10;
            }
            return value;
        }

        // Compute each key once; OrderBy is a stable sort, so ties keep input order.
        var keys = nums.Select(Mapped).ToArray();
        return Enumerable.Range(0, nums.Length).OrderBy(i => keys[i]).Select(i => nums[i]).ToArray();
    }
}
