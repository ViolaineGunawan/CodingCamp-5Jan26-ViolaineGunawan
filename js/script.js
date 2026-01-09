let todos = [];
let apakahedit = -1; //-1 brti gak dalam keadaan edit
function addtodo() {
  const jdl = document.getElementById("judultodo");
  const tgl = document.getElementById("tgltodo");
  if (apakahedit == -1) {
    if (jdl.value === "" || tgl.value === "") {
    alert("Please fill all fields");
    return;
}
    const temp = {
      judul: jdl.value,
      tanggal: tgl.value,
      status: false,
    };
    todos.push(temp);
  } else {
    todos[apakahedit].judul = jdl.value;
    todos[apakahedit].tanggal = tgl.value;

    apakahedit = -1;
    document.getElementById("submittodo").innerText = "Add";
  }
  jdl.value = "";
  tgl.value = "";
  viewtodo();
}

function viewtodo(a) {
  const isi = document.getElementById("isitodo");
  isi.innerHTML = "";
  for (let i = 0; i < todos.length; i++) {
    if (a === "done") {
      if (todos[i].status === true) {
        isi.innerHTML += `
<tr>
<td>${todos[i].judul}</td>
<td>${todos[i].tanggal}</td>
<td>
    <select  onchange="ubahstatus(${i}, this.value)">
        <option value="false" ${
          !todos[i].status ? "selected" : ""
        }>Not Done</option>
        <option value="true" ${todos[i].status ? "selected" : ""}>Done</option>
    </select>
</td>
<td>
<button onclick=edit(${i})>Edit</button>
<button onclick=deletetodo(${i})>Delete</button>
</td>
</tr>
        `;
      }
    } else if(a==="notdone") {
      if (todos[i].status === false) {
        isi.innerHTML += `
<tr>
<td>${todos[i].judul}</td>
<td>${todos[i].tanggal}</td>
<td>
    <select  onchange="ubahstatus(${i}, this.value)">
        <option value="false" ${
          !todos[i].status ? "selected" : ""
        }>Not Done</option>
        <option value="true" ${todos[i].status ? "selected" : ""}>Done</option>
    </select>
</td>
<td>
<button onclick=edit(${i})>Edit</button>
<button onclick=deletetodo(${i})>Delete</button>
</td>
</tr>
        `;
      }
    }else{
          isi.innerHTML += `
<tr>
<td>${todos[i].judul}</td>
<td>${todos[i].tanggal}</td>
<td>
    <select  onchange="ubahstatus(${i}, this.value)">
        <option value="false" ${
          !todos[i].status ? "selected" : ""
        }>Not Done</option>
        <option value="true" ${todos[i].status ? "selected" : ""}>Done</option>
    </select>
</td>
<td>
<button onclick=edit(${i})>Edit</button>
<button onclick=deletetodo(${i})>Delete</button>
</td>
</tr>
        `;
    }
  }
}

function deleteall() {
  todos = [];
  viewtodo();
}

function deletetodo(a) {
  todos.splice(a, 1);
  viewtodo();
}

function edit(a) {
  document.getElementById("judultodo").value = todos[a].judul;
  document.getElementById("tgltodo").value = todos[a].tanggal;
  apakahedit = a;
  document.getElementById("submittodo").innerText = "Save";
}

function ubahstatus(a, b) {
  todos[a].status = b === "true";
}
