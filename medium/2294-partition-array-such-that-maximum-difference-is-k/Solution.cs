public class Solution
{
    public int PartitionArray(int[] nums, int k)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int groups = 0;
        int start = 0; // smallest value of the current group
        for (int i = 0; i < a.Length; i++)
        {
            if (i == 0 || a[i] - start > k)
            {
                groups++;
                start = a[i];
            }
        }
        return groups;
    }
}
