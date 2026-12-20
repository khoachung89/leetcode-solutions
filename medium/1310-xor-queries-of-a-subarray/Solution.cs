public class Solution
{
    public int[] XorQueries(int[] arr, int[][] queries)
    {
        // prefix[i] = arr[0] ^ ... ^ arr[i-1]; XOR cancels the common prefix.
        var prefix = new int[arr.Length + 1];
        for (int i = 0; i < arr.Length; i++) prefix[i + 1] = prefix[i] ^ arr[i];
        var res = new int[queries.Length];
        for (int q = 0; q < queries.Length; q++)
            res[q] = prefix[queries[q][1] + 1] ^ prefix[queries[q][0]];
        return res;
    }
}
