public class Solution
{
    public string GenerateString(string str1, string str2)
    {
        int n = str1.Length, m = str2.Length, len = n + m - 1;
        var word = new char[len];
        var fixedPos = new bool[len];
        // 1) every 'T' forces a copy of str2
        for (int i = 0; i < n; i++)
        {
            if (str1[i] != 'T') continue;
            for (int j = 0; j < m; j++)
            {
                if (fixedPos[i + j] && word[i + j] != str2[j]) return "";
                word[i + j] = str2[j];
                fixedPos[i + j] = true;
            }
        }
        // 2) free cells start as the smallest letter
        for (int p = 0; p < len; p++) if (!fixedPos[p]) word[p] = 'a';
        // 3) break every 'F' window that still equals str2
        for (int i = 0; i < n; i++)
        {
            if (str1[i] != 'F') continue;
            bool equal = true;
            for (int j = 0; j < m && equal; j++) if (word[i + j] != str2[j]) equal = false;
            if (!equal) continue;
            int q = i + m - 1;
            while (q >= i && fixedPos[q]) q--;
            if (q < i) return "";
            word[q] = 'b'; // was 'a', so the window now differs
        }
        return new string(word);
    }
}
