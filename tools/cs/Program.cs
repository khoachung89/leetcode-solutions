// Runs the C# solutions against tests.json files.
// Usage: dotnet Harness.dll <manifest.json>
// manifest: [{ "key": "...", "ns": "LC.P0001", "tests": "/abs/tests.json" }]
using System.Collections;
using System.Reflection;
using System.Text.Json;
using System.Text.Json.Nodes;

public static class Harness
{
    static readonly JsonSerializerOptions Opts = new()
    {
        IncludeFields = true,
        NumberHandling = System.Text.Json.Serialization.JsonNumberHandling.AllowNamedFloatingPointLiterals,
    };

    public static int Main(string[] args)
    {
        var manifest = JsonNode.Parse(File.ReadAllText(args[0])).AsArray();
        var asm = typeof(Harness).Assembly;
        var report = new JsonObject();
        foreach (var item in manifest)
        {
            string key = item["key"].GetValue<string>();
            try
            {
                var spec = JsonNode.Parse(File.ReadAllText(item["tests"].GetValue<string>())).AsObject();
                string ns = item["ns"].GetValue<string>();
                var results = new JsonArray();
                foreach (var tc in spec["cases"].AsArray())
                {
                    try
                    {
                        results.Add(spec["design"]?.GetValue<bool>() == true
                            ? RunDesign(asm, ns, tc.AsObject())
                            : RunCase(asm, ns, spec, tc.AsObject()));
                    }
                    catch (Exception e)
                    {
                        var inner = e is TargetInvocationException t && t.InnerException != null ? t.InnerException : e;
                        results.Add(new JsonObject { ["error"] = inner.GetType().Name + ": " + inner.Message });
                    }
                }
                report[key] = new JsonObject { ["results"] = results };
            }
            catch (Exception e)
            {
                report[key] = new JsonObject { ["error"] = e.GetType().Name + ": " + e.Message };
            }
        }
        Console.Out.Write(report.ToJsonString());
        return 0;
    }

    static JsonObject RunCase(Assembly asm, string ns, JsonObject spec, JsonObject tc)
    {
        var type = asm.GetType(ns + ".Solution") ?? throw new Exception("type not found: " + ns + ".Solution");
        string fname = spec["function"].GetValue<string>();
        var input = tc["input"].AsArray();
        var method = type.GetMethods(BindingFlags.Public | BindingFlags.Instance | BindingFlags.Static)
            .Where(m => string.Equals(m.Name, fname, StringComparison.OrdinalIgnoreCase) && m.GetParameters().Length == input.Count)
            .FirstOrDefault() ?? throw new Exception("method not found: " + fname);
        var ps = method.GetParameters();
        var callArgs = new object[ps.Length];
        for (int i = 0; i < ps.Length; i++) callArgs[i] = ToIn(input[i], ps[i].ParameterType);
        object target = method.IsStatic ? null : Activator.CreateInstance(type);
        object ret = method.Invoke(target, callArgs);
        var argsOut = new JsonArray();
        foreach (var a in callArgs) argsOut.Add(ToOut(a));
        JsonNode retOut = method.ReturnType == typeof(void) ? null
            : ret == null && (method.ReturnType == typeof(ListNode) || method.ReturnType == typeof(TreeNode)) ? new JsonArray()
            : ToOut(ret);
        return new JsonObject { ["ret"] = retOut, ["args"] = argsOut };
    }

    static JsonObject RunDesign(Assembly asm, string ns, JsonObject tc)
    {
        var ops = tc["ops"].AsArray();
        var argLists = tc["args"].AsArray();
        var outArr = new JsonArray();
        string className = ops[0].GetValue<string>();
        var type = asm.GetType(ns + "." + className) ?? throw new Exception("type not found: " + className);
        object obj = null;
        for (int i = 0; i < ops.Count; i++)
        {
            var a = argLists[i]?.AsArray() ?? new JsonArray();
            if (i == 0)
            {
                var ctor = type.GetConstructors().First(c => c.GetParameters().Length == a.Count);
                obj = ctor.Invoke(ConvertArgs(ctor.GetParameters(), a));
                outArr.Add(null);
                continue;
            }
            string name = ops[i].GetValue<string>();
            var m = type.GetMethods(BindingFlags.Public | BindingFlags.Instance)
                .First(x => string.Equals(x.Name, name, StringComparison.OrdinalIgnoreCase) && x.GetParameters().Length == a.Count);
            object r = m.Invoke(obj, ConvertArgs(m.GetParameters(), a));
            outArr.Add(m.ReturnType == typeof(void) ? null : ToOut(r));
        }
        return new JsonObject { ["ret"] = outArr, ["args"] = new JsonArray() };
    }

    static object[] ConvertArgs(ParameterInfo[] ps, JsonArray a)
    {
        var res = new object[ps.Length];
        for (int i = 0; i < ps.Length; i++) res[i] = ToIn(a[i], ps[i].ParameterType);
        return res;
    }

    static object ToIn(JsonNode node, Type t)
    {
        if (t == typeof(ListNode)) return BuildList(node.AsArray());
        if (t == typeof(TreeNode)) return BuildTree(node.AsArray());
        if (t == typeof(ListNode[])) return node.AsArray().Select(x => BuildList(x.AsArray())).ToArray();
        if (t == typeof(TreeNode[])) return node.AsArray().Select(x => BuildTree(x.AsArray())).ToArray();
        if (t == typeof(char) && node is JsonValue cv && cv.TryGetValue<string>(out var cs) && cs.Length == 1) return cs[0];
        return node == null ? null : JsonSerializer.Deserialize(node.ToJsonString(), t, Opts);
    }

    static JsonNode ToOut(object o)
    {
        switch (o)
        {
            case null: return null;
            case ListNode l:
                {
                    var arr = new JsonArray();
                    int steps = 0;
                    for (var c = l; c != null; c = c.next)
                    {
                        arr.Add(c.val);
                        if (++steps > 1_000_000) throw new Exception("linked list too long (cycle?)");
                    }
                    return arr;
                }
            case TreeNode tr: return TreeToArray(tr);
            case string s: return JsonValue.Create(s);
            case char ch: return JsonValue.Create(ch.ToString());
            case IDictionary: return JsonSerializer.SerializeToNode(o, Opts);
            case IEnumerable e:
                {
                    var arr = new JsonArray();
                    foreach (var x in e) arr.Add(ToOut(x));
                    return arr;
                }
            default: return JsonSerializer.SerializeToNode(o, o.GetType(), Opts);
        }
    }

    static ListNode BuildList(JsonArray a)
    {
        var dummy = new ListNode();
        var cur = dummy;
        foreach (var v in a) { cur.next = new ListNode(v.GetValue<int>()); cur = cur.next; }
        return dummy.next;
    }

    static TreeNode BuildTree(JsonArray a)
    {
        if (a.Count == 0 || a[0] == null) return null;
        var root = new TreeNode(a[0].GetValue<int>());
        var q = new List<TreeNode> { root };
        int head = 0, i = 1;
        while (head < q.Count && i < a.Count)
        {
            var node = q[head++];
            if (i < a.Count && a[i] != null) { node.left = new TreeNode(a[i].GetValue<int>()); q.Add(node.left); }
            i++;
            if (i < a.Count && a[i] != null) { node.right = new TreeNode(a[i].GetValue<int>()); q.Add(node.right); }
            i++;
        }
        return root;
    }

    static JsonArray TreeToArray(TreeNode root)
    {
        var vals = new List<int?>();
        var q = new List<TreeNode> { root };
        for (int h = 0; h < q.Count; h++)
        {
            var n = q[h];
            if (n == null) { vals.Add(null); continue; }
            vals.Add(n.val);
            q.Add(n.left);
            q.Add(n.right);
        }
        while (vals.Count > 0 && vals[^1] == null) vals.RemoveAt(vals.Count - 1);
        var arr = new JsonArray();
        foreach (var v in vals) arr.Add(v.HasValue ? JsonValue.Create(v.Value) : null);
        return arr;
    }
}
