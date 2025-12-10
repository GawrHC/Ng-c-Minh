let firstName = "John";
console.log(firstName);
console.log(typeof(firstName)); //typeof: Kiểm tra kiểu dữ liệu của biến firstName
let lastName = "Kelvin";
console.log(lastName);
let email = "JohnKelvin@gmail.com";
console.log(email);
let create = "29/10/2025";
console.log(create);
let update = "30/10/2025";
console.log(update);
let deleted = "31/10/2025";
console.log(deleted);
console.log(typeof({name: "Alice"})); //object (key:value)
let lstStudent = true; //boolean: gtrị đúng hoặc sai
let selectedItem = null; //null: gtrị rỗng
let results; //undefined: chưa đc gán gtrị

let str = "Hello World";
console.log(str[0]);
console.log(str.length);  //length: Đếm số kí tự trog chuỗi

// Cộng 2 chuỗi bất kì: Sử dụng phép toán cộng
let str1 = "Hello";
let str2 = "World";
// let result = str1 + "" + str2
let result = str1.concat(" ", str2);
console.log(result);

// Chuyển đổi thành chữ hoa/chữ thường
let upperStr = str.toUpperCase(); //Chuyển toàn bộ chữ thành viết hoa
console.log(upperStr);

let lowerStr = str.toLocaleLowerCase();  //Chuyển toàn bộ chữ thành viết thường
console.log(lowerStr);

// Tách chuỗi lớn thành chuỗi con
let data = "apple,banana,orange"
let subString = data.split(",");
console.log(subString);

// Loại bỏ khoảng trắng
let text = "                   Hello World!!!            "
let trimmedText = text.trim();
console.log(trimmedText)

// Bài 1
let bio = "Chào mừng đến với lớp học javascript";
let bios = bio.split(" ")
let w1 = bios[0][0].toUpperCase() + bios[0].slice(1)
let w2 = bios[1][0].toUpperCase() + bios[1].slice(1)
let w3 = bios[2][0].toUpperCase() + bios[2].slice(1)
let w4 = bios[3][0].toUpperCase() + bios[3].slice(1)
let w5 = bios[4][0].toUpperCase() + bios[4].slice(1)
let w6 = bios[5][0].toUpperCase() + bios[5].slice(1)
let w7 = bios[6][0].toUpperCase() + bios[6].slice(1)
let resultsss = w1 + " " + w2 + " " + w3 + " " + w4 + " " + w5 + " " + w6 + " " + w7
console.log(resultsss)

// Bài 2
let str3 = "Hi";
let str4 = "everyone";
let resultss = str3 + " " + str4;
console.log(resultss);