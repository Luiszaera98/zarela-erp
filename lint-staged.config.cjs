const { ESLint } = require("eslint");

const filterIgnoredFiles = async (files) => {
  const eslint = new ESLint();
  const isIgnored = await Promise.all(
    files.map((file) => eslint.isPathIgnored(file)),
  );
  return files.filter((_, index) => !isIgnored[index]);
};

module.exports = {
  "*.{js,jsx,ts,tsx}": async (files) => {
    const filesToLint = await filterIgnoredFiles(files);
    if (filesToLint.length === 0) {
      return [];
    }
    return [
      `eslint ${filesToLint.map((file) => JSON.stringify(file)).join(" ")}`,
    ];
  },
  "*.{ts,tsx}": () => "npx tsc --noEmit",
};
