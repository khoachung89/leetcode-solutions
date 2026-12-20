public class Solution
{
    public int TitleToNumber(string columnTitle)
    {
        int result = 0;
        foreach (char ch in columnTitle)
        {
            // Horner's rule in base 26 with digits 1..26.
            result = result * 26 + (ch - 'A' + 1);
        }
        return result;
    }
}
