public class Solution
{
    public int StrongPasswordChecker(string password)
    {
        int n = password.Length;
        int missing = 3;
        if (password.Any(char.IsLower)) missing--;
        if (password.Any(char.IsUpper)) missing--;
        if (password.Any(char.IsDigit)) missing--;

        // replace: replacements needed to break every run of 3+ equal chars
        // mod0 / mod1: runs whose length % 3 is 0 / 1 (cheapest to shorten by deleting)
        int replace = 0, mod0 = 0, mod1 = 0;
        int i = 0;
        while (i < n)
        {
            int j = i;
            while (j < n && password[j] == password[i]) j++;
            int run = j - i;
            if (run >= 3)
            {
                replace += run / 3;
                if (run % 3 == 0) mod0++;
                else if (run % 3 == 1) mod1++;
            }
            i = j;
        }

        if (n < 6) return Math.Max(missing, 6 - n);
        if (n <= 20) return Math.Max(missing, replace);

        int delete = n - 20;
        replace -= Math.Min(delete, mod0); // one deletion saves one replacement
        replace -= Math.Min(Math.Max(delete - mod0, 0), mod1 * 2) / 2; // two deletions save one
        replace -= Math.Max(delete - mod0 - mod1 * 2, 0) / 3; // then three save one
        return delete + Math.Max(missing, replace);
    }
}
