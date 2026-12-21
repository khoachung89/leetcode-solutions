public class Solution
{
    public int FirstUniqueEven(int[] nums)
    {
        var freq = new Dictionary<int, int>();
        foreach (int x in nums) freq[x] = freq.GetValueOrDefault(x) + 1;
        foreach (int x in nums) if (x % 2 == 0 && freq[x] == 1) return x;
        return -1;
    }
}
