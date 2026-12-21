public class Solution
{
    public string[] AssignUmbrella(int[] rain)
    {
        int n = rain.Length, alice = 0, bob = 0;
        var res = new string[n];
        for (int i = 0; i < n; i++)
        {
            bool needBob = rain[i] == 1;
            bool needAlice = needBob && i + 1 < n && rain[i + 1] == 1;
            if (needAlice && alice <= bob) { res[i] = "Alice"; alice++; }
            else if (needBob) { res[i] = "Bob"; bob++; }
            else res[i] = "None";
        }
        return res;
    }
}
