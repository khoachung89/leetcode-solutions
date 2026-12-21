public class Solution
{
    public int VowelConsonantScore(string s)
    {
        int vowels = 0, consonants = 0;
        foreach (char ch in s)
        {
            if (ch >= 'a' && ch <= 'z')
            {
                if ("aeiou".IndexOf(ch) >= 0) vowels++;
                else consonants++;
            }
        }
        return consonants > 0 ? vowels / consonants : 0;
    }
}
