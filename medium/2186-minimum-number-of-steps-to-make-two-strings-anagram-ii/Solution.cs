public class Solution
{
    public int MinSteps(string s, string t)
    {
        var diff = new int[26];
        foreach (char ch in s) diff[ch - 'a']++;
        foreach (char ch in t) diff[ch - 'a']--;
        int steps = 0;
        foreach (int d in diff) steps += Math.Abs(d);
        return steps;
    }
}
