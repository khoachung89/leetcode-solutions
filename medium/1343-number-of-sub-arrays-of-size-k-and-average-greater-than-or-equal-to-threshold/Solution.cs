public class Solution
{
    public int NumOfSubarrays(int[] arr, int k, int threshold)
    {
        long target = (long)k * threshold; // average >= threshold  <=>  sum >= k * threshold
        long window = 0;
        for (int i = 0; i < k; i++) window += arr[i];
        int count = window >= target ? 1 : 0;
        for (int i = k; i < arr.Length; i++)
        {
            window += arr[i] - arr[i - k]; // slide: add the new item, drop the oldest
            if (window >= target) count++;
        }
        return count;
    }
}
