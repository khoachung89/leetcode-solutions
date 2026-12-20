/**
 * @param {string} path
 * @return {string}
 */
var simplifyPath = function (path) {
  const stack = []; // directory names from the root down
  for (const part of path.split("/")) {
    if (part === "" || part === ".") continue; // empty pieces come from repeated slashes
    if (part === "..") {
      stack.pop(); // go up; popping an empty array is a no-op (stay at the root)
    } else {
      stack.push(part); // any other name, "..." included
    }
  }
  return "/" + stack.join("/");
};

module.exports = { simplifyPath };
