public class Solution
{
    public int MaxFreqSum(string s)
    {
        var count = new int[26];
        foreach (char ch in s) count[ch - 'a']++;
        int vowel = 0, consonant = 0;
        for (int i = 0; i < 26; i++)
        {
            if ("aeiou".IndexOf((char)('a' + i)) >= 0) vowel = Math.Max(vowel, count[i]);
            else consonant = Math.Max(consonant, count[i]);
        }
        return vowel + consonant;
    }
}
