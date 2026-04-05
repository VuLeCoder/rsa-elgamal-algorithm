function calcInverse() {
  let a = parseInt(document.getElementById("invA").value);
  let m = parseInt(document.getElementById("invM").value);
  if (!a || !m) return;

  let table = [];
  let curr = ["-", 1, 0, m, 0, 1, a];
  table.push(curr);

  while (table[table.length - 1][6] !== 0) {
    let last = table[table.length - 1];
    if (last[6] === 1) break;

    let Q = Math.floor(last[3] / last[6]);
    let next = [
      Q,
      last[4],
      last[5],
      last[6],
      last[1] - Q * last[4],
      last[2] - Q * last[5],
      last[3] % last[6],
    ];
    table.push(next);
  }

  let body = document.getElementById("invTableBody");
  body.innerHTML = "";
  table.forEach((row) => {
    body.innerHTML += `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`;
  });

  document.getElementById("invResult").style.display = "block";
  let lastB3 = table[table.length - 1][6];
  let lastB2 = table[table.length - 1][5];

  if (lastB3 !== 1) {
    document.getElementById("finalInvRes").innerHTML =
      "Không tồn tại nghịch đảo vì GCD != 1";
  } else {
    let res = lastB2 < 0 ? lastB2 + m : lastB2;
    document.getElementById("finalInvRes").innerHTML =
      `Nghịch đảo của ${a} mod ${m} là: <span class="highlight-res">${res}</span>`;
  }
}
