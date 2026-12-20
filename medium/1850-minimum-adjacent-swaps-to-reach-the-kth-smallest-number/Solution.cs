public class Solution
{
    public int GetMinSwaps(string num, int k)
    {
        var target = num.ToCharArray();
        for (int t = 0; t < k; t++) NextPermutation(target); // a k-th larger one is guaranteed to exist

        var cur = num.ToCharArray();
        int swaps = 0;
        for (int i = 0; i < cur.Length; i++)
        {
            int j = i;
            while (cur[j] != target[i]) j++; // nearest matching digit
            for (; j > i; j--) // bubble it left
            {
                (cur[j], cur[j - 1]) = (cur[j - 1], cur[j]);
                swaps++;
            }
        }
        return swaps;
    }

    private static void NextPermutation(char[] a)
    {
        int i = a.Length - 2;
        while (a[i] >= a[i + 1]) i--;
        int j = a.Length - 1;
        while (a[j] <= a[i]) j--;
        (a[i], a[j]) = (a[j], a[i]);
        Array.Reverse(a, i + 1, a.Length - i - 1);
    }
}
