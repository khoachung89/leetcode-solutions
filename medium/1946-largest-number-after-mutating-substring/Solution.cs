public class Solution
{
    public string MaximumNumber(string num, int[] change)
    {
        var digits = num.ToCharArray();
        int n = digits.Length, i = 0;
        // skip digits that the mapping cannot improve
        while (i < n && change[digits[i] - '0'] <= digits[i] - '0') i++;
        // mutate while the mapping does not make the digit smaller
        while (i < n && change[digits[i] - '0'] >= digits[i] - '0')
        {
            digits[i] = (char)('0' + change[digits[i] - '0']);
            i++;
        }
        return new string(digits);
    }
}
