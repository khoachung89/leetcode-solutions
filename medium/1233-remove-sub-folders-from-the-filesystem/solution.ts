export function removeSubfolders(folder: string[]): string[] {
  const sorted = [...folder].sort();
  const result: string[] = [];
  for (const path of sorted) {
    // after sorting, a sub-folder comes right after its parent (or another sub-folder of it)
    if (result.length === 0 || !path.startsWith(result[result.length - 1] + "/")) {
      result.push(path);
    }
  }
  return result;
}
