"use strict";

/**
 * Custom markdownlint rule: MD060-autofix
 * Adds spaces around pipe characters in table separator lines
 *
 * Before: |--------------|-------------|
 * After:  | -------------- | ------------- |
 */
module.exports = {
  names: ["MD060-autofix", "table-separator-spacing"],
  description:
    "Table separator lines should have spaces around pipes (Auto-fixable)",
  tags: ["table"],
  function: function MD060Autofix(params, onError) {
    // Process each line looking for table separator lines
    params.lines.forEach(function (line, index) {
      const lineNumber = index + 1; // 1-indexed

      // Match table separator lines: lines containing only |, -, :, and spaces
      // Examples: |---|---| or |:---:|---:| or | --- | --- |
      const separatorPattern = /^\|?[\s:]*-+[\s:]*(\|[\s:]*-+[\s:]*)+\|?$/;

      if (separatorPattern.test(line.trim())) {
        // Check if the line needs spacing fixes
        // Pattern to detect missing spaces: |- or -| (without space)
        const needsSpacing =
          /\|-/.test(line) || // pipe followed directly by dash
          /-\|/.test(line) || // dash followed directly by pipe
          /\|:/.test(line) || // pipe followed directly by colon
          /:\|/.test(line); // colon followed directly by pipe

        if (needsSpacing) {
          // Build the fixed line:
          // 1. Add space after | (if followed by - or :)
          // 2. Add space before | (if preceded by - or :)
          let fixedLine = line
            .replace(/\|(-|:)/g, "| $1") // Add space after | before - or :
            .replace(/(-|:)\|/g, "$1 |"); // Add space before | after - or :

          onError({
            lineNumber: lineNumber,
            detail: "Table separator line should have spaces around pipes",
            fixInfo: {
              lineNumber: lineNumber,
              deleteCount: line.length,
              editColumn: 1,
              insertText: fixedLine
            }
          });
        }
      }
    });
  }
};
