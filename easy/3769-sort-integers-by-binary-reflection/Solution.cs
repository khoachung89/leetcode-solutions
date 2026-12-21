public class Solution
{
    public int[] SortByReflection(int[] nums)
    {
        static int Reflect(int x)
        {
            int r = 0;
            while (x > 0)
            {
                r = (r << 1) | (x & 1);
                x >>= 1;
            }
            return r;
        }
        return nums.OrderBy(Reflect).ThenBy(x => x).ToArray();
    }
}
