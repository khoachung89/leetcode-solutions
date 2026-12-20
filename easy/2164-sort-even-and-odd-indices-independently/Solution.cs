public class Solution
{
    public int[] SortEvenOdd(int[] nums)
    {
        var even = nums.Where((_, i) => i % 2 == 0).OrderBy(x => x).ToArray();          // ascending
        var odd = nums.Where((_, i) => i % 2 == 1).OrderByDescending(x => x).ToArray(); // descending
        var result = new int[nums.Length];
        for (int i = 0; i < nums.Length; i++) result[i] = i % 2 == 0 ? even[i / 2] : odd[i / 2];
        return result;
    }
}
