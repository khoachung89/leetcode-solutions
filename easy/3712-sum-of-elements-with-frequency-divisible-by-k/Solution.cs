public class Solution
{
    public int SumDivisibleByK(int[] nums, int k)
    {
        var freq = new Dictionary<int, int>();
        foreach (int x in nums) freq[x] = freq.GetValueOrDefault(x) + 1;
        int sum = 0;
        // a value contributes every one of its copies when its count is a multiple of k
        foreach (var (v, c) in freq) if (c % k == 0) sum += v * c;
        return sum;
    }
}
