public class Solution
{
    public int LargestSumAfterKNegations(int[] nums, int k)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        // Flip the most negative values first: each flip gains the most there.
        for (int i = 0; i < a.Length && k > 0 && a[i] < 0; i++)
        {
            a[i] = -a[i];
            k--;
        }
        int total = 0, min = int.MaxValue;
        foreach (var x in a)
        {
            total += x;
            min = Math.Min(min, x);
        }
        // Leftover flips: an even number cancels out; an odd one costs the smallest value.
        if (k % 2 == 1) total -= 2 * min;
        return total;
    }
}
