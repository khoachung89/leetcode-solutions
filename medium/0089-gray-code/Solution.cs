public class Solution
{
    public IList<int> GrayCode(int n)
    {
        var result = new List<int>(1 << n);
        // The i-th reflected binary Gray code is i XOR (i >> 1).
        for (int i = 0; i < 1 << n; i++) result.Add(i ^ (i >> 1));
        return result;
    }
}
