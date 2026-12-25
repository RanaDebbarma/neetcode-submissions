class Solution {
    /**
     * @param {string} num1
     * @param {string} num2
     * @return {string}
     */
    multiply(num1: string, num2: string): string {
        const digitMap: Record<string, number> = {
            "0": 0,
            "1": 1,
            "2": 2,
            "3": 3,
            "4": 4,
            "5": 5,
            "6": 6,
            "7": 7,
            "8": 8,
            "9": 9,
        };

        const n1 = num1.length;
        const n2 = num2.length;

        const product = Array(n1 + n2);

        for (let i2 = n2 - 1; i2 >= 0; i2--) {
            for (let i1 = n1 - 1; i1 >= 0; i1--) {
                const idx = i1 + i2 + 1;
                const num = digitMap[num2[i2]] * digitMap[num1[i1]];
                storeInProduct(num, idx);
            }
        }

        let res = "";
        for (const digit of product) {
            if (digit || res.length) {
                res += digit;
            }
        }

        return res.length ? res : "0";

        function storeInProduct(num: number, idx: number) {
            const sum = (product[idx] ?? 0) + num;

            product[idx] = sum % 10;

            const carry = Math.floor(sum / 10);

            if (carry > 0 && idx > 0) {
                storeInProduct(carry, idx - 1);
            }
        }
    }
}
