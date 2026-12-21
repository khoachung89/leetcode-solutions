public class Solution
{
    public int CountElements(int[] nums, int k)
    {
        int n = nums.Length;
        if (k == 0) return n;
        var a = (int[])nums.Clone();
        Array.Sort(a);
        // The k-th largest value: an element qualifies exactly when it is smaller than it.
        int pivot = a[n - k];
        int count = 0;
        foreach (int x in a) if (x < pivot) count++;
        return count;
    }
}
