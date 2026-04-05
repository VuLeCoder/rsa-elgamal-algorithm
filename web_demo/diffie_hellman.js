function calcDiffie() {
  // Lấy giá trị và chuyển sang BigInt để tính toán chính xác
  const p = BigInt(document.getElementById("dhP").value);
  const a = BigInt(document.getElementById("dhA").value);
  const xA = BigInt(document.getElementById("dhXA").value);
  const xB = BigInt(document.getElementById("dhXB").value);

  // Bước 1 & 2: Tính giá trị công khai A và B
  const yA = powerMod(a, xA, p);
  const yB = powerMod(a, xB, p);

  // Bước 3: Tính khóa chung K
  // Alice tính K = B^a mod p
  // Bob tính K = A^b mod p
  const Ka = powerMod(yB, xA, p);
  const Kb = powerMod(yA, xB, p);

  const stepsDiv = document.getElementById("dhSteps");
  document.getElementById("dhResult").style.display = "block";

  // Hiển thị quy trình chi tiết
  stepsDiv.innerHTML = `
        <div class="step-box">
            <p><b>1. Alice gửi cho Bob:</b> yA = a<sup>xA</sup> mod p = ${a}<sup>${xA}</sup> mod ${p} = <b class="highlight-res">${yA}</b></p>
            <p><b>2. Bob gửi cho Alice:</b> yB = a<sup>xB</sup> mod p = ${a}<sup>${xB}</sup> mod ${p} = <b class="highlight-res">${yB}</b></p>
        </div>
        
        <div class="step-box">
            <p><b>3. Tính khóa chung bí mật (K)</b></p>
            <p>👩‍🦰 <b>Alice tính:</b> K = yB<sup>xA</sup> mod p = ${yB}<sup>${xA}</sup> mod ${p} = <b class="highlight-res">${Ka}</b></p>
            <p>👨‍🦱 <b>Bob tính:</b> K = yA<sup>xB</sup> mod p = ${yA}<sup>${xB}</sup> mod ${p} = <b class="highlight-res">${Kb}</b></p>
            <hr>
            <p style="text-align: center;">✅ Khóa chung bí mật được thiết lập: <b>K = ${Ka}</b></p>
        </div>
    `;
}
