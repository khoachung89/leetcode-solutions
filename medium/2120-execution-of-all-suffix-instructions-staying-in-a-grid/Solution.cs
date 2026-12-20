public class Solution
{
    public int[] ExecuteInstructions(int n, int[] startPos, string s)
    {
        int m = s.Length;
        var answer = new int[m];
        for (int i = 0; i < m; i++)
        {
            int r = startPos[0], c = startPos[1], count = 0;
            for (int j = i; j < m; j++)
            {
                switch (s[j])
                {
                    case 'L': c--; break;
                    case 'R': c++; break;
                    case 'U': r--; break;
                    default: r++; break; // 'D'
                }
                if (r < 0 || r >= n || c < 0 || c >= n) break;
                count++;
            }
            answer[i] = count;
        }
        return answer;
    }
}
