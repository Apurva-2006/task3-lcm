
const express = require('express');

const app = express();

const PORT = process.env.PORT || 3000;

// Replace this with your transformed email address
const EMAIL_PATH = 'sujeetmore600@student_sfit_ac_in';

function gcd(a, b) {
    while (b !== 0n) {
        let temp = b;
        b = a % b;
        a = temp;
    }

    return a;
}

function lcm(a, b) {
    return (a / gcd(a, b)) * b;
}

app.get('/' + EMAIL_PATH, (req, res) => {

    const x = req.query.x;
    const y = req.query.y;

    if (
        typeof x !== 'string' ||
        typeof y !== 'string' ||
        !/^[1-9]\d*$/.test(x) ||
        !/^[1-9]\d*$/.test(y)
    ) {
        return res.type('text/plain').send('NaN');
    }

    try {
        const num1 = BigInt(x);
        const num2 = BigInt(y);

        const result = lcm(num1, num2);

        return res.type('text/plain').send(result.toString());

    } catch (error) {
        return res.type('text/plain').send('NaN');
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});