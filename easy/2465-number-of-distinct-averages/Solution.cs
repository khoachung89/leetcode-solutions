public class Solution
{
    public int DistinctAverages(int[] nums)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        var sums = new HashSet<int>();
        // Each round removes the current smallest and largest; the average is
        // sum / 2, so distinct sums give distinct averages (no floats needed).
        for (int i = 0, j = a.Length - 1; i < j; i++, j--) sums.Add(a[i] + a[j]);
        return sums.Count;
    }
}
