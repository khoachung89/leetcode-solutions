public class Solution
{
    public bool CanReach(string s, int minJump, int maxJump)
    {
        int n = s.Length;
        var reach = new bool[n];
        reach[0] = true;
        int window = 0; // reachable indexes in [i - maxJump, i - minJump]
        for (int i = 1; i < n; i++)
        {
            if (i - minJump >= 0 && reach[i - minJump]) window++; // enters the window
            if (i - maxJump - 1 >= 0 && reach[i - maxJump - 1]) window--; // leaves it
            reach[i] = s[i] == '0' && window > 0;
        }
        return reach[n - 1];
    }
}
