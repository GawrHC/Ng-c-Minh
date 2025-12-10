// Cú pháp khai báo mảng (Array)
let emptyArray = [];
let fruits = ["Apple", "Banana", "Cherry"]
let numbers = [1, 2, 3, 4, 5]
let mixedArray = [2, "Hello", true, null, undefined]

// Truy vấn mảng khi biết chỉ số: <arrayName>[index]
console.log(mixedArray[1])

// Push: Thêm 1 phần tử vào cuối của mảng
fruits.push("Mango")
console.log(fruits)

// Splice: Thay đổi nội dung của 1 mảng bằng cách xoá hoặc thêm 1 phần tử mới
// splice(start, deleteCount, item1, item2, ...)
fruits.splice(1, 1, "BlueBerry", "Strawberry")
console.log(fruits)

// indexOf(searchElement, fromIndex)
console.log(fruits.indexOf("Banana"))
console.log(fruits[-1])

for(let i = 0; i < fruits.length; i++) {
    console.log(fruits[1])
}

let person = {
    name: "John",
    age: 30,
    job: "Developer"
}
// Truy cập thuộc tính trong đối tượng
console.log(person.name)
console.log(person["age"])
// Cập nhật thuộc tính trong object sau khi đã khai báo
person.name = "Quang"
person["age"] = 18
console.log(person)

