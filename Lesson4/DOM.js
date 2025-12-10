// const form = document.getElementById("form1")
// console.log(form.fname.value)
// console.log(form.lname.value)

// console.log(form.fname.value + " " + form.lname.value)

// form.fname.style.backgroundColor = "cyan"
// form.lname.style.backgroundColor = "lightpink"

let dropdown = document.querySelector("#colorSelect")
console.log(dropdown.length)
for(let i = 0; i < dropdown.length; i++) {
    console.log(dropdown[i].innerText)
}