const ema = require('./ema');

function dema(values, period) {
    if (!values || values.length === 0 || period < 0) {
        return values ? values.map(() => NaN) : [];
    }
    if (period > values.length) {
        return values.map(() => NaN);
    }
    const ema1 = ema(values, period);
    const ema2 = ema(ema1, period);
    const result = [];
    const warmup = (period - 1) * 2;
    for (let i = 0; i < values.length; i++) {
        if (i < warmup) {
            result.push(NaN);
        } else {
            result.push(2 * ema1[i] - ema2[i - 1]);
        }
    }
    return result;
}

module.exports = { dema };
