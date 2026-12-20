public class Solution
{
    public int KIncreasing(int[] arr, int k)
    {
        int ops = 0;
        var tails = new List<int>(); // tails[L] = smallest tail of a non-decreasing subsequence of length L + 1
        for (int start = 0; start < k; start++)
        {
            // the chain start, start + k, start + 2k, ... must become non-decreasing
            tails.Clear();
            int length = 0;
            for (int i = start; i < arr.Length; i += k)
            {
                int x = arr[i];
                // first tail strictly greater than x: equal values may extend the subsequence
                int lo = 0, hi = tails.Count;
                while (lo < hi)
                {
                    int mid = (lo + hi) >> 1;
                    if (tails[mid] <= x) lo = mid + 1;
                    else hi = mid;
                }
                if (lo == tails.Count) tails.Add(x);
                else tails[lo] = x;
                length++;
            }
            ops += length - tails.Count; // keep the longest non-decreasing subsequence, change the rest
        }
        return ops;
    }
}
