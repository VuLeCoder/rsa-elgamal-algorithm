let dsa_p, dsa_q, dsa_g, dsa_y, dsa_x;

function dsaKeyGen() {
  dsa_p = BigInt(document.getElementById("dsaP").value);
  dsa_q = BigInt(document.getElementById("dsaQ").value);
  dsa_x = BigInt(document.getElementById("dsaX").value);
  const h_base = BigInt(document.getElementById("dsaH_base").value);

  let e = (dsa_p - 1n) / dsa_q;
  dsa_g = powerMod(h_base, e, dsa_p);

  if (dsa_g <= 1n) {
    alert("Lỗi: g phải > 1. Hãy thử chọn h khác!");
    return;
  }

  dsa_y = powerMod(dsa_g, dsa_x, dsa_p);

  document.getElementById("dsaResult").style.display = "block";
  document.getElementById("dsaSteps").innerHTML = `
        <div class="step-box">
            <h3>📜 Bước 1: Khởi tạo hệ thống (Alice)</h3>
            <p>- Tính tham số <b>g</b> = h<sup>(p-1)/q</sup> mod p = ${h_base}<sup>(${dsa_p}-1)/${dsa_q}</sup> mod ${dsa_p} = <b>${dsa_g}</b></p>
            <p>- Tính khóa công khai <b>y</b> = g<sup>x</sup> mod p = ${dsa_g}<sup>${dsa_x}</sup> mod ${dsa_p} = <b>${dsa_y}</b></p>
            <p><i>=> Khóa công khai y = ${dsa_y} đã sẵn sàng.</i></p>
        </div>
    `;

  document.getElementById("step-sign").innerHTML = "";
  document.getElementById("step-verify").innerHTML = "";
}

function dsaSign() {
  if (!dsa_y) {
    alert("Vui lòng tạo khóa trước!");
    return;
  }

  const h = BigInt(document.getElementById("dsaH").value);
  const k = BigInt(document.getElementById("dsaK").value);

  const r = powerMod(dsa_g, k, dsa_p) % dsa_q;

  const k_inv = calculateInverseSimple(k, dsa_q);
  const s = (k_inv * (h + dsa_x * r)) % dsa_q;

  document.getElementById("dsaR_Input").value = r;
  document.getElementById("dsaS_Input").value = s;

  document.getElementById("step-sign").innerHTML = `
        <hr>
        <div class="step-box">
            <h3>✍️ Bước 2: Tạo chữ ký (Alice)</h3>
            <p>- Tính <b>r</b> = (g<sup>k</sup> mod p) mod q = (${dsa_g}<sup>${k}</sup> mod ${dsa_p}) mod ${dsa_q} = <b>${r}</b></p>
            <p>- Tính <b>s</b> = k<sup>-1</sup>(H + x·r) mod q = ${k_inv}(${h} + ${dsa_x}·${r}) mod ${dsa_q} = <b>${s}</b></p>
            <p>✅ Đã gửi bộ {r, s} = {${r}, ${s}} cho Bob.</p>
        </div>
    `;
}

function dsaVerify() {
  if (!dsa_y) return;

  const r = BigInt(document.getElementById("dsaR_Input").value);
  const s = BigInt(document.getElementById("dsaS_Input").value);
  const h = BigInt(document.getElementById("dsaH").value);

  const w = calculateInverseSimple(s, dsa_q);

  const u1 = (h * w) % dsa_q;

  const u2 = (r * w) % dsa_q;

  const term1 = powerMod(dsa_g, u1, dsa_p);
  const term2 = powerMod(dsa_y, u2, dsa_p);
  const v = ((term1 * term2) % dsa_p) % dsa_q;

  const isValid = v === r;

  document.getElementById("step-verify").innerHTML = `
        <hr>
        <div class="step-box" style="padding-left: 5px; border-left: 4px solid ${isValid ? "#27ae60" : "#e74c3c"};">
            <h3>🔍 Bước 3: Xác thực (Bob)</h3>
            <p> - Tính <b>w</b> = s<sup>-1</sup> mod q = ${s}<sup>-1</sup> mod ${dsa_q} = <b>${w}</b></p>
            <p> - Tính <b>u1</b> = H · w mod q = ${h} · ${w} mod ${dsa_q} = <b>${u1}</b></p>
            <p> - Tính <b>u2</b> = r · w mod q = ${r} · ${w} mod ${dsa_q} = <b>${u2}</b></p>
            <p> - Tính <b>v</b> = (g<sup>u1</sup>·y<sup>u2</sup> mod p) mod q = <b>${v}</b></p>
            
            <h4 style="color: ${isValid ? "#27ae60" : "#e74c3c"}">
                Kết quả: v (${v}) ${isValid ? "==" : "!="} r (${r}) => ${isValid ? "Chữ ký HỢP LỆ ✅" : "Chữ ký GIẢ MẠO ❌"}
            </h4>
        </div>
    `;
}
