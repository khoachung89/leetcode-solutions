public class Solution
{
    public int FindSpecialInteger(int[] arr)
    {
        int n = arr.Length, step = n / 4;
        // A run longer than n / 4 must cover both i and i + n / 4 for some i.
        for (int i = 0; i + step < n; i++)
            if (arr[i] == arr[i + step]) return arr[i];
        return arr[0]; // not reached for valid input
    }
}
