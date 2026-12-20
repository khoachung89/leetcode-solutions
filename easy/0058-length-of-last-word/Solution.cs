public class Solution
{
    public int LengthOfLastWord(string s)
    {
        int i = s.Length - 1;
        while (i >= 0 && s[i] == ' ') i--; // skip trailing spaces
        int length = 0;
        while (i >= 0 && s[i] != ' ') // count the letters of the last word
        {
            length++;
            i--;
        }
        return length;
    }
}
