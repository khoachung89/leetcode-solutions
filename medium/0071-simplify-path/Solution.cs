public class Solution
{
    public string SimplifyPath(string path)
    {
        var stack = new List<string>(); // directory names from the root down
        foreach (var part in path.Split('/'))
        {
            if (part == "" || part == ".") continue; // empty pieces come from repeated slashes
            if (part == "..")
            {
                if (stack.Count > 0) stack.RemoveAt(stack.Count - 1); // go up; at the root, stay there
            }
            else
            {
                stack.Add(part); // any other name, "..." included
            }
        }
        return "/" + string.Join("/", stack);
    }
}
