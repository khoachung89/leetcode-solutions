public class Solution
{
    public string GcdOfStrings(string str1, string str2)
    {
        // Both strings are repeats of one common block exactly when the two
        // concatenation orders agree; that block then has length gcd(len1, len2).
        if (str1 + str2 != str2 + str1) return "";
        int a = str1.Length, b = str2.Length;
        while (b != 0) (a, b) = (b, a % b);
        return str1.Substring(0, a);
    }
}
