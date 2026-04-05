function powerMod(base, exp, mod) {
  let res = 1n;
  base = BigInt(base) % BigInt(mod);
  exp = BigInt(exp);
  let n = BigInt(mod);
  while (exp > 0n) {
    if (exp % 2n === 1n) res = (res * base) % n;
    base = (base * base) % n;
    exp = exp / 2n;
  }
  return res;
}

function calculateInverseSimple(a, m) {
  a = BigInt(a);
  m = BigInt(m);
  let m0 = m;
  let x0 = 0n;
  let x1 = 1n;

  if (m === 1n) return 0n;

  while (a > 1n) {
    let q = a / m;
    let t = m;
    m = a % m;
    a = t;
    t = x0;
    x0 = x1 - q * x0;
    x1 = t;
  }

  if (x1 < 0n) x1 += m0;
  return x1;
}
