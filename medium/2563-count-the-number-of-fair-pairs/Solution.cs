public class Solution
{
    public long CountFairPairs(int[] nums, int lower, int upper)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);

        long AtMost(long limit)
        {
            // Pairs i < j with a[i] + a[j] <= limit, by two pointers on the sorted array.
            long count = 0;
            int i = 0, j = a.Length - 1;
            while (i < j)
            {
                if ((long)a[i] + a[j] <= limit)
                {
                    count += j - i; // a[i] pairs with every index in (i, j]
                    i++;
                }
                else j--;
            }
            return count;
        }

        return AtMost(upper) - AtMost((long)lower - 1);
    }
}
