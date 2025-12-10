// Bài 1:
function tinh_tong(n) {
    let tong = 0;
    for (let i = 1; i <= n; i++) {
        tong += i;
    }
    return tong;
}

console.log(tinh_tong(3));
// Bài 2
function la_so_nguyen_to(num) {
  if (num < 2) {
    return num + " không phải là số nguyên tố.";
  }

  for (let i = 2; i <= num; i++) {
    if (num % i == 0) {
      return num + " không phải là số nguyên tố.";
    }
  }

  return num + " là số nguyên tố.";
}

console.log(la_so_nguyen_to(3)); 

// Bài 3
function tinhGiaiThua(m) {
  if (m === 0 || m === 1) return 1;
  let ketQua = 1;
  for (let i = 2; i <= m; i++) {
    ketQua = ketQua * i;
  }
  return ketQua;
}

let so = 5;
console.log(so + "! = " + tinhGiaiThua(so));

// Bài 4
function c_to_f(c){
    return c * 1.8 + 32;
}

function f_to_c(f){
    return(f-32)/1.8;
}   