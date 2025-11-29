export const evaluateExpression = (expression: string): number => {
    try {
        let sanitized = expression.replace(/√/g, 'Math.sqrt(');

        const openParens = (sanitized.match(/\(/g) || []).length;
        const closeParens = (sanitized.match(/\)/g) || []).length;
        if (openParens > closeParens) {
            sanitized += ')'.repeat(openParens - closeParens);
        }

        if (!/^[0-9+\-*/().^Mathsqrt\s]+$/.test(sanitized)) {
            return NaN;
        }

        sanitized = sanitized.replace(/\^/g, '**');

        const result = new Function(`return ${sanitized}`)();
        return parseFloat(result.toFixed(8));
    } catch (error) {
        return NaN;
    }
};
