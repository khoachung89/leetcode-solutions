public class Solution
{
    public int MaxDifference(string s)
    {
        var freq = new int[26];
        foreach (char ch in s) freq[ch - 'a']++;
        int maxOdd = 0, minEven = int.MaxValue;
        foreach (int v in freq)
        {
            if (v % 2 == 1) maxOdd = Math.Max(maxOdd, v);
            else if (v > 0) minEven = Math.Min(minEven, v);
        }
        return maxOdd - minEven;
    }
}
