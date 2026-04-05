let rsa_n = null,
  rsa_e = null,
  rsa_d = null;

function rsaGenerateKey() {
  const p = BigInt(document.getElementById("rsaP").value);
  const q = BigInt(document.getElementById("rsaQ").value);
  const e = BigInt(document.getElementById("rsaE").value);

  rsa_n = p * q;
  const phi = (p - 1n) * (q - 1n);
  const d = calculateInverseSimple(e, phi);

  rsa_e = e;
  rsa_d = d;

  // Cập nhật hiển thị nhanh ở khung của Bob
  document.getElementById("pubKeyDisplay").innerText =
    `{e, n} = {${e}, ${rsa_n}}`;
  document.getElementById("privKeyDisplay").innerText =
    `{d, p, q} = {${d}, ${p}, ${q}}`;
  document.getElementById("bobKeyResult").style.display = "block";

  const resDiv = document.getElementById("rsaResult");
  const stepsDiv = document.getElementById("rsaCalculationSteps");

  if (resDiv && stepsDiv) {
    resDiv.style.display = "block";
    stepsDiv.innerHTML = `
            <div id="step-keygen" class="step-box">
                <h3>📜 Quy trình tạo khóa của Bob:</h3>
                <p>1. Tính <b>n = p * q</b> = ${p} * ${q} = <b>${rsa_n}</b></p>
                <p>2. Tính số thực Euler <b>Φ(n)</b> = (p-1)(q-1) = (${p}-1)(${q}-1) = <b>${phi}</b></p>
                <p>3. Tìm số <b>d</b> (nghịch đảo modulo của e):</p>
                <p style="padding-left: 20px;">d = ${e}⁻¹ mod ${phi} => <b>d = ${d}</b></p>
                <hr>
                <p>✅ <b>Khóa công khai (Public Key):</b> {e, n} = <b>{${e}, ${rsa_n}}</b></p>
                <p>✅ <b>Khóa bí mật (Private Key):</b> {d, p, q} = <b>{${d}, ${p}, ${q}}</b></p>
            </div>
            <div id="step-encrypt"></div>
            <div id="step-decrypt"></div>
        `;
  }
}

function rsaEncrypt() {
  if (!rsa_n || !rsa_e) {
    alert("⚠️ Thông báo: Bob chưa tạo khóa!");
    return;
  }
  const m = BigInt(document.getElementById("rsaM").value);
  const c = powerMod(m, rsa_e, rsa_n);

  document.getElementById("rsaC_Input").value = c;

  const encryptDiv = document.getElementById("step-encrypt");
  const decryptDiv = document.getElementById("step-decrypt");

  if (encryptDiv) {
    encryptDiv.innerHTML = `
            <hr>
            <div class="step-box"">
                <h3>🔐 Alice mã hóa: M = ${m}</h3>
                <p>Công thức: C = Mᵉ mod n</p>
                <p>C = ${m} <sup>${rsa_e}</sup> mod ${rsa_n} = <b class="highlight-res">${c}</b></p>
            </div>
        `;
    if (decryptDiv) decryptDiv.innerHTML = "";
  }
}

function rsaDecrypt() {
  if (!rsa_d) {
    alert("⚠️ Thông báo: Chưa có khóa bí mật!");
    return;
  }
  const c = BigInt(document.getElementById("rsaC_Input").value);
  const m_recovered = powerMod(c, rsa_d, rsa_n);

  const decryptDiv = document.getElementById("step-decrypt");
  if (decryptDiv) {
    decryptDiv.innerHTML = `
            <hr>
            <div class="step-box"">
                <h3>🔓 Bob giải mã: C = ${c}</h3>
                <p>Công thức: M = Cᵈ mod n</p>
                <p>M =  ${c} <sup>${rsa_d}</sup> mod ${rsa_n} = <b class="highlight-res">${m_recovered}</b></p>
                <p>=> Kết quả bản rõ: <b>${m_recovered}</b></p>
            </div>
        `;
  }
}
