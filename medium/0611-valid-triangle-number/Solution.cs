public class Solution
{
    public int TriangleNumber(int[] nums)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int count = 0;
        // Fix the largest side a[k]; count pairs i < j < k with a[i] + a[j] > a[k].
        for (int k = a.Length - 1; k >= 2; k--)
        {
            int i = 0, j = k - 1;
            while (i < j)
            {
                if (a[i] + a[j] > a[k])
                {
                    count += j - i; // every i' in [i, j) also works with this j
                    j--;
                }
                else
                {
                    i++;
                }
            }
        }
        return count;
    }
}
