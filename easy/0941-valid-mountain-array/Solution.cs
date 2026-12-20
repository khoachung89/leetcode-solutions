public class Solution
{
    public bool ValidMountainArray(int[] arr)
    {
        int n = arr.Length;
        int i = 0;
        while (i + 1 < n && arr[i] < arr[i + 1]) i++; // climb while strictly increasing
        if (i == 0 || i == n - 1) return false; // no way up, or no way down
        while (i + 1 < n && arr[i] > arr[i + 1]) i++; // descend while strictly decreasing
        return i == n - 1;
    }
}
