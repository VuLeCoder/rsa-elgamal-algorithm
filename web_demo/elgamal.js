let el_q, el_a, el_y, el_x;

function elKeyGen() {
  el_q = BigInt(document.getElementById("elQ").value);
  el_a = BigInt(document.getElementById("elA").value);
  el_x = BigInt(document.getElementById("elX").value);

  el_y = powerMod(el_a, el_x, el_q);

  document.getElementById("pubKeyVal").innerText =
    `{q, a, yA} = {${el_q}, ${el_a}, ${el_y}}`;
  document.getElementById("bobKeyDisplay").style.display = "block";

  const steps = document.getElementById("elSteps");
  document.getElementById("elResult").style.display = "block";
  steps.innerHTML = `
        <div class="step-box">
            <h3>📜 Bước 1: Bob tạo khóa</h3>
            <p>Khóa bí mật: <b>x = ${el_x}</b></p>
            <p>Khóa công khai yA = a<sup>xA</sup> mod p = ${el_a}<sup>${el_x}</sup> mod ${el_q} = <b>${el_y}</b></p>
        </div>
        <div id="el-encrypt-step"></div>
        <div id="el-decrypt-step"></div>
    `;
}

function elEncrypt() {
  if (!el_y) {
    alert("⚠️ Lỗi: Bob chưa tạo và công khai khóa!");
    return;
  }
  const m = BigInt(document.getElementById("elM").value);
  const k = BigInt(document.getElementById("elK").value);

  const c1 = powerMod(el_a, k, el_q);
  const K = powerMod(el_y, k, el_q);
  const c2 = (m * K) % el_q;

  document.getElementById("elC1_Input").value = c1;
  document.getElementById("elC2_Input").value = c2;

  document.getElementById("el-encrypt-step").innerHTML = `
        <hr>
        <div class="step-box"">
            <h3>🔐 Bước 2: Alice mã hóa và gửi</h3>
            <p>1. c1 = a<sup>k</sup> mod q = ${el_a}<sup>${k}</sup> mod ${el_q} = <b>${c1}</b></p>
            <p>2. c2 = (m · yA<sup>k</sup>) mod q = (${m} · ${el_y}<sup>${k}</sup>) mod ${el_q} = <b>${c2}</b></p>
            <p>➡️ Bản mã {c1, c2} = {${c1}, ${c2}} đã được gửi tới Bob.</p>
        </div>
    `;
  document.getElementById("el-decrypt-step").innerHTML = "";
}

function elDecrypt() {
  if (!el_x) {
    alert("⚠️ Lỗi: Chưa có khóa bí mật để giải mã!");
    return;
  }
  const c1 = BigInt(document.getElementById("elC1_Input").value);
  const c2 = BigInt(document.getElementById("elC2_Input").value);

  const s = powerMod(c1, el_x, el_q);
  const s_inv = calculateInverseSimple(s, el_q);
  const m_recovered = (c2 * s_inv) % el_q;

  document.getElementById("el-decrypt-step").innerHTML = `
        <hr>
        <div class="step-box"">
            <h3>🔓 Bước 3: Bob giải mã</h3>
            <p>1. Tính s = c1<sup>xA</sup> mod q = ${c1}<sup>${el_x}</sup> mod ${el_q} = <b>${s}</b></p>
            <p>2. Nghịch đảo s⁻¹ mod ${el_q} = <b>${s_inv}</b></p>
            <p>3. Bản rõ M = (c2 · s⁻¹) mod q = (${c2} · ${s_inv}) mod ${el_q} = <b class="highlight-res">${m_recovered}</b></p>
        </div>
    `;
}
