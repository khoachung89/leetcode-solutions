public class Solution
{
    public void DuplicateZeros(int[] arr)
    {
        int n = arr.Length;
        int zeros = 0; // shift of arr[i] = zeros in arr[0..i]
        foreach (int x in arr) if (x == 0) zeros++;
        // Walk backwards so every write lands on a slot already read.
        for (int i = n - 1; i >= 0; i--)
        {
            if (i + zeros < n) arr[i + zeros] = arr[i];
            if (arr[i] == 0)
            {
                zeros--; // the first copy of this zero sits one place earlier
                if (i + zeros < n) arr[i + zeros] = 0;
            }
        }
    }
}
