let ad = prompt("Adinizi daxil edin: ")
let soyad = prompt("Soyadinizi daxil edin: ")
let yas = Number(prompt("Yasinizi daxil edin: "))
console.log(ad, soyad, yas)


let a = 5
let b = 7
let cem = a + b
let ferq = a - b
let hasil = a * b
let nisbet = a / b
console.log(cem, ferq, hasil, nisbet)


let mehsulQiymeti = 12
let endirimFaizi = 20
let yekunQiymet = mehsulQiymeti - mehsulQiymeti * endirimFaizi / 100
console.log(yekunQiymet)


let eded = Number(prompt("ededi daxil edin: "))
if (eded > 0) {
    console.log("eded musbetdir")
}
else if (eded == 0) {
    console.log("eded 0-dir")
}
else {
    console.log("eded menfidir")
}


let eded2 = Number(prompt("ededi daxil edin: "))
if (eded2 % 2 == 0) {
    console.log("eded cutdur")
}
else {
    console.log("eded tekdir")
}


let x = 2
let y = 3
let z = 4
if (x >= y && x >= z) {
    console.log(x, "en boyukdur")
}
else if (y >= x && y >= z) {
    console.log(y, "en boyukdur")
}
else {
    console.log(z, "en boyukdur")
}


let bal = Number(prompt("bali daxil edin: "))
switch (true) {
    case bal > 100 || bal < 0:
        console.log("bal 0-100 arasinda olmalidir")
        break
    case bal >= 91:
        console.log("A")
        break
    case bal >= 81:
        console.log("B")
        break
    case bal >= 71:
        console.log("C")
        break
    case bal >= 61:
        console.log("D")
        break
    case bal >= 51:
        console.log("E")
        break
    default:
        console.log("F")
}


let gun = Number(prompt("heftenin gununu daxil edin (1-7): "))
switch (gun) {
    case 1:
        console.log("Bazar ertesi")
        break
    case 2:
        console.log("Cersenbe axsami")
        break
    case 3:
        console.log("Cersenbe")
        break
    case 4:
        console.log("Cume axsami")
        break
    case 5:
        console.log("Cume")
        break
    case 6:
        console.log("Senbe")
        break
    case 7:
        console.log("Bazar")
        break
    default:
        console.log("bele bir gun yoxdur")
}


let cutler = []
for (let i = 1; i <= 100; i++) {
    if (i % 2 == 0) {
        cutler.push(i)
    }
}
console.log(cutler)


let cem100 = 0
for (let i = 1; i <= 100; i++) {
    cem100 += i
}
console.log(cem100)


let faktEded = Number(prompt("faktorial ucun ededi daxil edin: "))
let faktorial = 1
for (let i = 1; i <= faktEded; i++) {
    faktorial *= i
}
console.log(faktorial)


let sadeYoxla = Number(prompt("ededi daxil edin: "))
let sadedir = true
if (sadeYoxla < 2) {
    sadedir = false
}
for (let i = 2; i < sadeYoxla; i++) {
    if (sadeYoxla % i == 0) {
        sadedir = false
        break
    }
}
if (sadedir) {
    console.log(sadeYoxla, "sade ededdir")
}
else {
    console.log(sadeYoxla, "sade eded deyil")
}


for (let i = 1; i <= 10; i++) {
    for (let j = 1; j <= 10; j++) {
        console.log(i + " x " + j + " = " + i * j)
    }
}


let reqemler = [1, 324, 35, 46, 44, 53]
let min = reqemler[0]
let max = reqemler[0]
reqemler.forEach(function (reqem) {
    if (reqem < min) {
        min = reqem
    }
    if (reqem > max) {
        max = reqem
    }
})
console.log("en boyuk: " + max)
console.log("en kicik: " + min)


let ballar = [12, 23, 34, 45]
let ballarCemi = 0
ballar.forEach(function (bal) {
    ballarCemi += bal
})
console.log(ballarCemi / ballar.length)


let siyahi = [12, 23, 34, 45, 45, 36, 34]
let tekrarlananlar = []
for (let i = 0; i < siyahi.length; i++) {
    for (let j = i + 1; j < siyahi.length; j++) {
        if (siyahi[i] == siyahi[j] && !tekrarlananlar.includes(siyahi[i])) {
            tekrarlananlar.push(siyahi[i])
        }
    }
}
console.log(tekrarlananlar)


let qarisiq = [5, -3, 12, -8, 0, -1, 7]
let menfiler = []
for (let i = 0; i < qarisiq.length; i++) {
    if (qarisiq[i] < 0) {
        menfiler.push(qarisiq[i])
    }
}
console.log(menfiler)


let esas = [12, 23, 34, 45, 56, 67, 78]
let tersine = []
for (let i = esas.length - 1; i >= 0; i--) {
    tersine.push(esas[i])
}
console.log(tersine)


function topla(a, b) {
    return a + b
}
let netice = topla(5, 7)
console.log(netice)


function saitSayi(metn) {
    let saitler = "aeəıioöuü"
    let say = 0
    for (let herf of metn.toLowerCase()) {
        if (saitler.includes(herf)) {
            say++
        }
    }
    return say
}
console.log(saitSayi("Salam dunya"))
console.log(saitSayi("JavaScript"))
console.log(saitSayi("Azərbaycan"))


function palindromdur(soz) {
    let ters = ""
    for (let i = soz.length - 1; i >= 0; i--) {
        ters += soz[i]
    }
    return soz.toLowerCase() == ters.toLowerCase()
}
console.log(palindromdur("qazaq"))
console.log(palindromdur("Ana"))
console.log(palindromdur("salam"))


function cutEdedler(arr) {
    let netice = []
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 == 0) {
            netice.push(arr[i])
        }
    }
    return netice
}
console.log(cutEdedler([1, 2, 3, 4, 5, 6]))
console.log(cutEdedler([7, 10, 13, 20]))
console.log(cutEdedler([1, 3, 5]))
