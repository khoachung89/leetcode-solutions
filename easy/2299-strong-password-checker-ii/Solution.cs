public class Solution
{
    public bool StrongPasswordCheckerII(string password)
    {
        if (password.Length < 8) return false;
        const string specials = "!@#$%^&*()-+";
        bool lower = false, upper = false, digit = false, special = false;
        for (int i = 0; i < password.Length; i++)
        {
            char ch = password[i];
            if (i > 0 && password[i - 1] == ch) return false;
            if (ch >= 'a' && ch <= 'z') lower = true;
            else if (ch >= 'A' && ch <= 'Z') upper = true;
            else if (ch >= '0' && ch <= '9') digit = true;
            else if (specials.IndexOf(ch) >= 0) special = true;
        }
        return lower && upper && digit && special;
    }
}
