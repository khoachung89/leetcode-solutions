public class Solution
{
    public int[] ApplyOperations(int[] nums)
    {
        var a = (int[])nums.Clone();
        int n = a.Length;
        for (int i = 0; i + 1 < n; i++)
        {
            if (a[i] == a[i + 1])
            {
                a[i] *= 2;
                a[i + 1] = 0;
            }
        }
        var res = new int[n];
        int w = 0; // next slot for a non-zero value
        foreach (var x in a)
            if (x != 0) res[w++] = x;
        return res;
    }
}
