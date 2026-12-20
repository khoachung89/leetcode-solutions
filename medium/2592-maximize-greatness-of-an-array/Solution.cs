public class Solution
{
    public int MaximizeGreatness(int[] nums)
    {
        var arr = (int[])nums.Clone();
        Array.Sort(arr);
        int matched = 0;
        foreach (int x in arr)
        {
            if (x > arr[matched]) matched++;
        }
        return matched;
    }
}
