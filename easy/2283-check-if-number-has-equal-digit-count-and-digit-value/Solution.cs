public class Solution
{
    public bool DigitCount(string num)
    {
        var freq = new int[10];
        foreach (char c in num) freq[c - '0']++;
        // digit i of num must say how many times i appears
        for (int i = 0; i < num.Length; i++)
            if (freq[i] != num[i] - '0') return false;
        return true;
    }
}
