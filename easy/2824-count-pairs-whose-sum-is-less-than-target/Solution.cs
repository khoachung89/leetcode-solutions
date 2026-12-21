public class Solution
{
    public int CountPairs(IList<int> nums, int target)
    {
        int[] a = nums.ToArray();
        Array.Sort(a);
        int lo = 0, hi = a.Length - 1, count = 0;
        while (lo < hi)
        {
            if (a[lo] + a[hi] < target)
            {
                // a[lo] pairs with every index in lo+1..hi.
                count += hi - lo;
                lo++;
            }
            else
            {
                hi--;
            }
        }
        return count;
    }
}
