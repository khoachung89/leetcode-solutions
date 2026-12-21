public class Solution
{
    public IList<int> LastVisitedIntegers(int[] nums)
    {
        var seen = new List<int>(); // positive integers in the order they appear
        var ans = new List<int>();
        int k = 0; // length of the current run of -1 values
        foreach (int x in nums)
        {
            if (x == -1)
            {
                k++;
                ans.Add(k <= seen.Count ? seen[seen.Count - k] : -1);
            }
            else
            {
                seen.Add(x);
                k = 0;
            }
        }
        return ans;
    }
}
