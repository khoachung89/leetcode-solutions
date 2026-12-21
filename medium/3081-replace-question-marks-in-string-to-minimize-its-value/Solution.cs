public class Solution
{
    public string MinimizeStringValue(string s)
    {
        var count = new int[26];
        int questions = 0;
        foreach (char ch in s)
        {
            if (ch == '?') questions++;
            else count[ch - 'a']++;
        }
        var picks = new int[questions];
        for (int q = 0; q < questions; q++)
        {
            // the least used letter adds the least cost; ties go to the smaller letter
            int c = 0;
            for (int i = 1; i < 26; i++) if (count[i] < count[c]) c = i;
            count[c]++;
            picks[q] = c;
        }
        Array.Sort(picks); // same cost in any order; sorted gives the smallest string
        var output = s.ToCharArray();
        int p = 0;
        for (int i = 0; i < output.Length; i++)
            if (output[i] == '?') output[i] = (char)('a' + picks[p++]);
        return new string(output);
    }
}
