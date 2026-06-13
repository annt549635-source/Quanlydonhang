function dangNhap(){

let user =
document.getElementById("user")?.value;

let pass =
document.getElementById("pass")?.value;

if(user=="admin" && pass=="123456"){

window.location.href="index.html";

}else{

let tb=document.getElementById("tb");

if(tb){
tb.innerHTML="Sai tài khoản hoặc mật khẩu";
}

}

}

function themDon(){

let ma =
document.getElementById("maDon").value;

let kh =
document.getElementById("khachHang").value;

let tt =
document.getElementById("trangThai").value;

let bang =
document.getElementById("dsDon");

bang.innerHTML += `
<tr>
<td>${ma}</td>
<td>${kh}</td>
<td>${tt}</td>
<td>
<button onclick="this.parentElement.parentElement.remove()">
Xóa
</button>
</td>
</tr>
`;

}