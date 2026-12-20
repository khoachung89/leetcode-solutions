public class Solution
{
    public int[] RelativeSortArray(int[] arr1, int[] arr2)
    {
        var count = new int[1001]; // values lie in 0..1000
        foreach (int x in arr1) count[x]++;
        var result = new int[arr1.Length];
        int pos = 0;
        foreach (int x in arr2)
        {
            // first the values of arr2, in arr2's order
            while (count[x]-- > 0) result[pos++] = x;
            count[x] = 0;
        }
        for (int x = 0; x <= 1000; x++)
        {
            // then the leftovers in ascending order
            while (count[x]-- > 0) result[pos++] = x;
        }
        return result;
    }
}
