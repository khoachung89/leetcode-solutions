public class Solution
{
    public int PasswordStrength(string password)
    {
        int score = 0;
        foreach (char ch in new HashSet<char>(password)) // each distinct character counts once
        {
            if (ch >= 'a' && ch <= 'z') score += 1;
            else if (ch >= 'A' && ch <= 'Z') score += 2;
            else if (ch >= '0' && ch <= '9') score += 3;
            else score += 5; // one of "!@#$"
        }
        return score;
    }
}
