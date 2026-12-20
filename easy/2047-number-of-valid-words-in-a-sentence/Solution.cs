public class Solution
{
    public int CountValidWords(string sentence)
    {
        int count = 0;
        foreach (string token in sentence.Split(' ', StringSplitOptions.RemoveEmptyEntries))
        {
            if (Valid(token)) count++;
        }
        return count;
    }

    private static bool IsLower(char c) => c >= 'a' && c <= 'z';

    private static bool Valid(string token)
    {
        int hyphens = 0;
        int last = token.Length - 1;
        for (int i = 0; i <= last; i++)
        {
            char c = token[i];
            if (char.IsDigit(c)) return false;
            if (c == '-')
            {
                hyphens++;
                // one hyphen at most, with a lowercase letter on each side
                if (hyphens > 1 || i == 0 || i == last) return false;
                if (!IsLower(token[i - 1]) || !IsLower(token[i + 1])) return false;
            }
            else if ((c == '!' || c == '.' || c == ',') && i != last)
            {
                return false; // punctuation only as the final character
            }
        }
        return true;
    }
}
