public class Solution
{
    public bool IsValid(string word)
    {
        if (word.Length < 3) return false;
        bool vowel = false, consonant = false;
        foreach (char ch in word)
        {
            if (char.IsAsciiLetter(ch))
            {
                if ("aeiouAEIOU".IndexOf(ch) >= 0) vowel = true;
                else consonant = true;
            }
            else if (!char.IsAsciiDigit(ch))
            {
                return false;
            }
        }
        return vowel && consonant;
    }
}
