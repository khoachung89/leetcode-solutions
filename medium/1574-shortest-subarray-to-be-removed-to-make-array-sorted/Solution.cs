public class Solution
{
    public int FindLengthOfShortestSubarray(int[] arr)
    {
        int n = arr.Length;
        int left = 0; // arr[0..left] is non-decreasing
        while (left + 1 < n && arr[left] <= arr[left + 1]) left++;
        if (left == n - 1) return 0;
        int right = n - 1; // arr[right..n-1] is non-decreasing
        while (right > 0 && arr[right - 1] <= arr[right]) right--;
        int best = Math.Min(n - left - 1, right); // keep only the prefix, or only the suffix
        int j = right;
        for (int i = 0; i <= left; i++)
        {
            while (j < n && arr[j] < arr[i]) j++;
            best = Math.Min(best, j - i - 1); // keep arr[0..i] and arr[j..]
        }
        return best;
    }
}
