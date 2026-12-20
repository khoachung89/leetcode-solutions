public class Solution
{
    public int PercentageLetter(string s, char letter)
    {
        int hits = 0;
        foreach (char c in s) if (c == letter) hits++;
        return hits * 100 / s.Length; // integer division rounds down
    }
}
