public class Solution
{
    public string GetSmallestString(int n, int k)
    {
        // Fill from the right: each position takes as much value as it can (up to 'z'),
        // while leaving at least 1 for every position still to its left.
        var res = new char[n];
        Array.Fill(res, 'a');
        k -= n; // every position holds at least 'a' (value 1)
        for (int i = n - 1; k > 0; i--)
        {
            int add = Math.Min(25, k);
            res[i] = (char)('a' + add);
            k -= add;
        }
        return new string(res);
    }
}
