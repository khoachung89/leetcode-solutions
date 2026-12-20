public class Solution
{
    public bool AreSentencesSimilar(string sentence1, string sentence2)
    {
        string[] a = sentence1.Split(' '), b = sentence2.Split(' ');
        if (a.Length > b.Length) (a, b) = (b, a); // a is the shorter one
        int i = 0;
        while (i < a.Length && a[i] == b[i]) i++;
        int j = 0;
        while (j < a.Length - i && a[a.Length - 1 - j] == b[b.Length - 1 - j]) j++;
        return i + j == a.Length;
    }
}
