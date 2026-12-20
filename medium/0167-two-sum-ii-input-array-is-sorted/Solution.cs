public class Solution
{
    public int[] TwoSum(int[] numbers, int target)
    {
        int lo = 0, hi = numbers.Length - 1;
        while (lo < hi)
        {
            int s = numbers[lo] + numbers[hi];
            if (s == target) return new[] { lo + 1, hi + 1 }; // 1-indexed
            if (s < target) lo++; // need a bigger sum
            else hi--; // need a smaller sum
        }
        return Array.Empty<int>();
    }
}
