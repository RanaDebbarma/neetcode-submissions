class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        const map = {
            ")": "(",
            "]": "[",
            "}": "{",
        };

        const stack = [];

        for (const bracket of s) {
            if (map[bracket]) {
                if (stack.length && stack[stack.length - 1] === map[bracket]) stack.pop();
                else return false;
            } else {
                stack.push(bracket);
            }
        }

        return stack.length === 0;
    }
}
