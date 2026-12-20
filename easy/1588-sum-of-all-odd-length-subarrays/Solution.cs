public class Solution
{
    public int SumOddLengthSubarrays(int[] arr)
    {
        int n = arr.Length;
        int total = 0;
        for (int i = 0; i < n; i++)
        {
            // (i + 1) choices of start, (n - i) of end; about half give an odd length.
            int subarrays = (i + 1) * (n - i);
            total += arr[i] * ((subarrays + 1) / 2);
        }
        return total;
    }
}
