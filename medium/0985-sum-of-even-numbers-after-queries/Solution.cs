public class Solution
{
    public int[] SumEvenAfterQueries(int[] nums, int[][] queries)
    {
        var a = (int[])nums.Clone(); // work on a copy
        int even = 0;
        foreach (int x in a) if (x % 2 == 0) even += x;
        var res = new int[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            int val = queries[q][0], idx = queries[q][1];
            if (a[idx] % 2 == 0) even -= a[idx]; // old value leaves the sum
            a[idx] += val;
            if (a[idx] % 2 == 0) even += a[idx]; // new value joins the sum
            res[q] = even;
        }
        return res;
    }
}
