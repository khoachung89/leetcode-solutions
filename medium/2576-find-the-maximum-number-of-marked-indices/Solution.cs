public class Solution
{
    public int MaxNumOfMarkedIndices(int[] nums)
    {
        int[] a = (int[])nums.Clone();
        Array.Sort(a);
        int n = a.Length;
        int half = n / 2;
        int i = 0; // next small element waiting for a partner
        for (int j = n - half; j < n; j++)
        {
            if (i < half && 2L * a[i] <= a[j]) i++;
        }
        return 2 * i;
    }
}
