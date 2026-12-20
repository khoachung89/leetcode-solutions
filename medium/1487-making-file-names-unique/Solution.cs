public class Solution
{
    public string[] GetFolderNames(string[] names)
    {
        var nextK = new Dictionary<string, int>(); // name in use -> next suffix number to try
        var result = new string[names.Length];
        for (int i = 0; i < names.Length; i++)
        {
            string name = names[i];
            if (!nextK.TryGetValue(name, out int k))
            {
                nextK[name] = 1;
                result[i] = name;
                continue;
            }
            while (nextK.ContainsKey($"{name}({k})")) k++;
            string newName = $"{name}({k})";
            nextK[name] = k + 1;
            nextK[newName] = 1;
            result[i] = newName;
        }
        return result;
    }
}
