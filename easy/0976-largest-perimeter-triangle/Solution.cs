public class Solution
{
    public int LargestPerimeter(int[] nums)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        Array.Reverse(a);
        // For the largest side a[i], the best partners are the next two largest.
        for (int i = 0; i + 2 < a.Length; i++)
        {
            if (a[i + 1] + a[i + 2] > a[i]) return a[i] + a[i + 1] + a[i + 2];
        }
        return 0;
    }
}
