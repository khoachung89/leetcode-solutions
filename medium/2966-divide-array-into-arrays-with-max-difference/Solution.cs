public class Solution
{
    public int[][] DivideArray(int[] nums, int k)
    {
        var sorted = (int[])nums.Clone();
        Array.Sort(sorted);
        var result = new int[sorted.Length / 3][];
        for (int i = 0; i < sorted.Length; i += 3)
        {
            // the tightest possible triple for sorted[i] is already too wide
            if (sorted[i + 2] - sorted[i] > k) return new int[0][];
            result[i / 3] = new[] { sorted[i], sorted[i + 1], sorted[i + 2] };
        }
        return result;
    }
}
