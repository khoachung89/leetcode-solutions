public class Solution
{
    public int SmallestIndex(int[] nums)
    {
        for (int i = 0; i < nums.Length; i++)
        {
            int x = nums[i], s = 0;
            while (x > 0) { s += x % 10; x /= 10; }
            if (s == i) return i;
        }
        return -1;
    }
}
