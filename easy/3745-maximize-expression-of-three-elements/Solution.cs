public class Solution
{
    public int MaximizeExpressionOfThree(int[] nums)
    {
        // a + b - c is largest with a, b the two largest values and c the smallest
        var s = (int[])nums.Clone();
        Array.Sort(s);
        int n = s.Length;
        return s[n - 1] + s[n - 2] - s[0];
    }
}
