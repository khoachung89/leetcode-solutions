public class Solution
{
    public bool CheckDistances(string s, int[] distance)
    {
        var first = new int[26]; // index of each letter's first occurrence
        Array.Fill(first, -1);
        for (int i = 0; i < s.Length; i++)
        {
            int c = s[i] - 'a';
            if (first[c] == -1) first[c] = i;
            else if (i - first[c] - 1 != distance[c]) return false;
        }
        return true;
    }
}
