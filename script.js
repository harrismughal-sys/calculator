
let btnSum = document.getElementById("cal_sum")
let btnSub = document.getElementById("cal_sub")
let btnMul = document.getElementById("cal_mult")
let btnDivide = document.getElementById("cal_div")

let result = document.getElementById("result")

btnSum.addEventListener('click' , ()=>{
    let fNum = Number(document.getElementById("first_num").value)
let sNum = Number(document.getElementById("snd").value)
let resultSum =  fNum + sNum
    result.innerHTML = resultSum
})
btnSub.addEventListener('click' , ()=>{
    let fNum = Number(document.getElementById("first_num").value)
let sNum = Number(document.getElementById("snd").value)
let resultSum =  fNum - sNum
    result.innerHTML = resultSum
})
btnMul.addEventListener('click' , ()=>{
    let fNum = Number(document.getElementById("first_num").value)
let sNum = Number(document.getElementById("snd").value)
let resultSum =  fNum * sNum
    result.innerHTML = resultSum
})
btnDivide.addEventListener('click' , ()=>{
    let fNum = Number(document.getElementById("first_num").value)
let sNum = Number(document.getElementById("snd").value)

if(sNum === 0) {
    result.innerHTML = '<p style="color:red;">Number cannot divided by zero </p>'
    return
}
if(fNum > sNum){
    let resultSum =  fNum * sNum
    result.innerHTML = resultSum
    return
}

let resultSum =  fNum / sNum
    result.innerHTML = resultSum
})
