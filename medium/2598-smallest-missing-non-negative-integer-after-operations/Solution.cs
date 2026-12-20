public class Solution
{
    public int FindSmallestInteger(int[] nums, int value)
    {
        var count = new int[value];
        foreach (int x in nums)
        {
            count[((x % value) + value) % value]++;
        }
        int m = 0;
        while (count[m % value] > 0)
        {
            count[m % value]--;
            m++;
        }
        return m;
    }
}
