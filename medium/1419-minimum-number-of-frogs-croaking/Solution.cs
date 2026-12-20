public class Solution
{
    public int MinNumberOfFrogs(string croakOfFrogs)
    {
        var waiting = new int[5]; // waiting[i] = frogs whose next letter is "croak"[i]
        int active = 0, best = 0;
        foreach (char ch in croakOfFrogs)
        {
            int i = "croak".IndexOf(ch);
            if (i < 0) return -1;
            if (i == 0)
            {
                active++; // a new croak starts (reusing a finished frog if any)
                best = Math.Max(best, active);
            }
            else
            {
                if (waiting[i] == 0) return -1; // no frog is ready to say this letter
                waiting[i]--;
            }
            if (i == 4) active--; // croak finished; this frog is free again
            else waiting[i + 1]++;
        }
        return active == 0 ? best : -1;
    }
}
