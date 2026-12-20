public class Solution
{
    public int[] Decrypt(int[] code, int k)
    {
        int n = code.Length;
        var res = new int[n];
        if (k == 0) return res;
        // window [start, end] relative to index 0, taken circularly
        int start = k > 0 ? 1 : n + k;
        int end = k > 0 ? k : n - 1;
        int window = 0;
        for (int j = start; j <= end; j++) window += code[j % n];
        for (int i = 0; i < n; i++)
        {
            res[i] = window;
            window -= code[start % n];
            start++;
            end++;
            window += code[end % n];
        }
        return res;
    }
}
