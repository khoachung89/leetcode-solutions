public class Solution
{
    public IList<int> PancakeSort(int[] arr)
    {
        // arr is a permutation of 1..n. For size = n down to 2: bring the value size to the
        // front with one flip, then flip it down to index size - 1, where it stays for good.
        var flips = new List<int>();
        for (int size = arr.Length; size > 1; size--)
        {
            int i = Array.IndexOf(arr, size);
            if (i == size - 1) continue; // already in place
            if (i > 0)
            {
                flips.Add(i + 1);
                Array.Reverse(arr, 0, i + 1);
            }
            flips.Add(size);
            Array.Reverse(arr, 0, size);
        }
        return flips;
    }
}
