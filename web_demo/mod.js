function calcPowerMod() {
  let a = BigInt(document.getElementById("base").value);
  let k = BigInt(document.getElementById("exp").value);
  let n = BigInt(document.getElementById("modn").value);
  if (!a || !k || !n) return;

  let binaryK = k.toString(2);
  let htmlBinary = `<b>Bước 1: Phân tích số mũ ${k} ra nhị phân:</b><br>`;
  htmlBinary += `<div class="binary-box">${k} = ${binaryK}₂</div>`;
  document.getElementById("binaryProcess").innerHTML = htmlBinary;

  let tableBody = document.getElementById("modTableBody");
  tableBody.innerHTML = "";

  let currentExpVal = a % n;
  let finalRes = 1n;
  let steps = binaryK.split("").reverse();

  for (let i = 0; i < steps.length; i++) {
    let isTake = steps[i] === "1";
    if (isTake) finalRes = (finalRes * currentExpVal) % n;

    let row = `<tr>
          <td>Mũ 2<sup>${i}</sup></td>
          <td>${a}<sup>${2 ** i}</sup> mod ${n} = ${currentExpVal}</td>
          <td>${currentExpVal}</td>
          <td class="${isTake ? "take" : "ignore"}">${isTake ? "(Lấy)" : "(Bỏ)"}</td>
      </tr>`;
    tableBody.innerHTML += row;
    currentExpVal = (currentExpVal * currentExpVal) % n;
  }

  document.getElementById("modResult").style.display = "block";
  document.getElementById("finalModRes").innerHTML =
    `Kết quả cuối cùng: <span class="highlight-res">${finalRes}</span>`;
}
