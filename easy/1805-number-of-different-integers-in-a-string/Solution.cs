public class Solution
{
    public int NumDifferentIntegers(string word)
    {
        var seen = new HashSet<string>();
        int i = 0, n = word.Length;
        while (i < n)
        {
            if (!char.IsDigit(word[i]))
            {
                i++;
                continue;
            }
            int j = i;
            while (j < n && char.IsDigit(word[j])) j++;
            while (i < j - 1 && word[i] == '0') i++; // drop leading zeros, keep one digit
            seen.Add(word.Substring(i, j - i));
            i = j;
        }
        return seen.Count;
    }
}
