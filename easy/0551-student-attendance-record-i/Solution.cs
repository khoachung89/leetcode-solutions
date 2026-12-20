public class Solution
{
    public bool CheckRecord(string s)
    {
        int absences = 0, lateStreak = 0;
        foreach (char ch in s)
        {
            if (ch == 'A' && ++absences >= 2) return false;
            if (ch == 'L')
            {
                if (++lateStreak >= 3) return false;
            }
            else
            {
                lateStreak = 0; // any other day breaks the run of lates
            }
        }
        return true;
    }
}
