let students = ["Minh", "Huy", "Bảo", "Hùng"]
let list = document.getElementById("studentList");
for(i = 0; i < students.lenght; i++)  {
    let li = document.createdElement("li");
    li.textContent = students[i];
    list.appendChild(li);
}

// function sayHello() {
//     console.log("Xin chào, TP-JSA19");
// }
const sayHello = () => {
    console.log("Xin chào, TP-JSA19")
}

sayHello();

// function tinhDienTichHCN(width, height) { //width, height parameter
//     return width * height;
// }
const tinhDienTichHCN = (width, height) => {
    return width * height;  
}
let area = tinhDienTichHCN(5, 10); //5, 10 argument
console.log("Diện tích hình chữ nhật là: ", area)