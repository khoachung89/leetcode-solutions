public class Solution
{
    public int CountTime(string time)
    {
        static bool Matches(string pattern, int value)
        {
            string text = value.ToString("D2");
            return (pattern[0] == '?' || pattern[0] == text[0]) && (pattern[1] == '?' || pattern[1] == text[1]);
        }
        int hours = 0, minutes = 0;
        for (int h = 0; h < 24; h++) if (Matches(time.Substring(0, 2), h)) hours++;
        for (int m = 0; m < 60; m++) if (Matches(time.Substring(3), m)) minutes++;
        return hours * minutes;
    }
}
