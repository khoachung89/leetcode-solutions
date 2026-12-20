public class Solution
{
    public IList<int> CircularPermutation(int n, int start)
    {
        // The reflected Gray code i ^ (i >> 1) is a cycle in which neighbours differ in one bit.
        // XOR with start keeps that property (it flips the same bits everywhere) and moves 0 to start.
        var res = new List<int>(1 << n);
        for (int i = 0; i < 1 << n; i++) res.Add(start ^ i ^ (i >> 1));
        return res;
    }
}
