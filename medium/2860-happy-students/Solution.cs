public class Solution
{
    public int CountWays(IList<int> nums)
    {
        var a = nums.ToArray();
        Array.Sort(a);
        int n = a.Length;
        int ways = 0;
        // Pick k students: they must be the k smallest values (a[0..k-1]).
        for (int k = 0; k <= n; k++)
        {
            bool chosenOk = k == 0 || a[k - 1] < k; // every chosen student needs k > nums
            bool restOk = k == n || a[k] > k;       // every other student needs k < nums
            if (chosenOk && restOk) ways++;
        }
        return ways;
    }
}
