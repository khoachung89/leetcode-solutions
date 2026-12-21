public class Solution
{
    public int ReverseDegree(string s)
    {
        // 'a' is worth 26, 'b' 25, ..., 'z' 1; multiply by the 1-based position
        int total = 0;
        for (int i = 0; i < s.Length; i++) total += (26 - (s[i] - 'a')) * (i + 1);
        return total;
    }
}
