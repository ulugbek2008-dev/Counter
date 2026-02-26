// //1. Son musbat/manfiyligini tekshirish
// function tekshir(son) {
//   if (son > 0) {
//     return "musbat";
//   } else if (num < 0) {
//     return "manfiy";
//   } else {
//     console.log('nol')
//   }
// }
// tekshir(1)




// //2. Matndagi harflar sonini hisoblash

// function uzunlik(matn) {
//   return matn.length
// }
// console.log(uzunlik('juuhguugjtn'))




// //3. 1 dan n gacha yig‘indini topish
// function yigindi(n) {
//   let sum = 0;
//   for (let i = 1; i <= n; i++) {
//     sum += i;
//   }
//   return sum;
// }


// //4. Boolean bo‘yicha matn qaytarish
// function borYoqqi(qiymat) {
//   if (qiymat === true) {
//     console.log("ha")
//   } else {
//     console.log("yoq")
//   }
// }




// //5. Ikki string bir xilmi-yo‘qmi?
// function solishtir(a, b) {
//   if (a === b) {
//     console.log ("bir xil")
//   } else {
//     console.log( "farq qiladi")
//   }
// }

// solishtir('1', true);











// //6. Uchta sondan eng kichigini topish
// function kichik(a, b, c) {
//   let min = a;
//   if (a > b && a > c){
//   } else{
    
//   }
  

  

  
// // }


// //1.Berilgan ikkita son a va b. Ularning mutlaq farqini qaytaring.  Math.abs() → sonni mutlaq qiymatga aylantiradi.
// function mutlaqFarq(a, b) {
//   return Math.abs(a - b);
// }

// console.log( mutlaqFarq(5, 12));
// console.log( mutlaqFarq(12, 5));



// //2.Uchta son berilgan. Eng kattasini qaytaring.
// function engKattasi(a, b, c) {
//   return Math.max(a, b, c);
// }

// console.log(engKattasi(3, 9, 5));


// //3.min va max berilgan. Shu oraliqdagi tasodifiy butun son qaytaring
// function tasodifiySon(min, max) {
//   return Math.floor(Math.random() * (max - min + 1));
// }

// console.log(tasodifiySon(1, 10));

// //4.berilgan massivdan eng katta va eng kichik sonlar yegʻindisini topadigan funksiya yarating.
// function engkatvaengkichYarat(arr) {
//   const min = Math.min(...arr);
//   const max = Math.max(...arr);
//   return min + max;
// }

// console.log(engkatvaengkichYarat([3, 7, 1, 9, 4]));



// //5.Sozlardan iborat massiv berilsa ular ichidan uzunligi 5dan kam bolgan sozlarni filterlang.Filter() ishlating.
// function filtrlash(words) {
//   return words.filter(word => word.length < 5);
// }
// console.log(filtrlash(["salom", "hi", "dunyo", "js", "code"]));




// //1.Bo‘sh Set yaratish Bo‘sh Set yarating va uni konsolga chiqaring.
// const boshSet = new Set();
// console.log(boshSet);


// //2.Set ga element qo‘shish Set yarating va unga 1, 2, 3 sonlarini qo‘shing.
// const sonlar = new Set();
// sonlar.add(1);
// sonlar.add(2);
// sonlar.add(3);

// console.log(sonlar);

// //3.Takroriy elementlar bilan Set Array: [1, 2, 2, 3, 3, 4] Shundan Set yasang va natijani konsolga chiqaring.
// const arr = [1,2,2,3,4,5,5,6];
// const takroriy = new Set(arr);
// console.log(takroriy);


// //4.Set uzunligini topish Set ichida nechta element borligini aniqlang.
// console.log(takroriy.size);



// //5. Set ichida element bor-yo‘qligini tekshirish Set ichida 5 soni bor yoki yo‘qligini tekshiring.
// console.log(takroriy.has(5));


// //6.Set dan element o‘chirish Set ichidan 3 sonini o‘chiring.
// const arr1 = [1,2,3,4,5];
// const takroriy2 = new Set(arr);
// takroriy2.delete(3);
// console.log(takroriy2);


// //7.Set dagi barcha elementlarni chiqarish Set ichidagi barcha elementlarni for...of bilan konsolga chiqaring.
// //?????

// // takroriy2.clear()


// //8.Set ni array ga aylantirish Set → Array ga o‘tkazing.
// const araygaotk = [...takroriy2];
// console.log('ffff',araygaotk);


// //9.deleteElement(set, value) Sharti: Set ichidan berilgan elementni o‘chirsin va yangilangan Set ni qaytarsin.
// //?????


// //10. String dan Set yasash String: "hello" Shundan Set yasang va nechta harf borligini chiqaring.
// const soz = "hello";
// const yasa = new Set(soz)

// console.log(yasa)








// const products = [
//   { nomi: "Telefon", narxi: 2500000, kategoriya: "Elektronika", soni: 5 },
//   { nomi: "Noutbuk", narxi: 5500000, kategoriya: "Elektronika", soni: 0 },
//   { nomi: "Quloqchin", narxi: 150000, kategoriya: "Aksessuar", soni: 12 },
//   { nomi: "Monitor", narxi: 1200000, kategoriya: "Texnika", soni: 3 },
//   { nomi: "Klaviatura", narxi: 300000, kategoriya: "Aksessuar", soni: 7 }
// ];



// const ombordagiMahsulot = products.filter(product =>product.soni > 0 && product.narxi > 200000);
// console.log("1-bosqich:", ombordagiMahsulot);


// function narxFilter(massiv,narx) {
//   return massiv.filter(tovar => tovar.narxi > narx);
// }

// console.log(narxFilter(products,'500000'))



// ```
// Map vs Filter


// Onlayn do‘kon – Chegirma va soliq
// Shart:

// Product object bor (nom, narx, kategoriya, soni)(kamida 5a obyekt yaratilinadi).

// 1. Faqat omborda bor (soni > 0) va narxi 200 000 dan yuqori mahsulotlarni ajrating. (filter)

// 2. Ularga 15% chegirma qo‘llang.(map)

// 3. ularga ishlab chiqarilga sana qoshin 2026.01.xx
// xx o'rniga 1dan 31 gacha tasodifiy son qoying

// 4. 15-yanvardan keyin ishlab chiqarilga tovarlani filterlang

// ```


// const sonlar = [1,2,3,4,5,6,7,8,9,10];
// const juftlar = sonlar.filter(son => son % 2 === 0).filter(son => son > 5);
// console.log(juftlar);










// const mahsulotlar = [
//   { nom: "Noutbook", narx: 250000, kategoriya: "Elektronika", soni: 10 },
//   { nom: "Telefon", narx: 180000, kategoriya: "Elektronika", soni: 5 },
//   { nom: "Televizor", narx: 300000, kategoriya: "Elektronika", soni: 20 },
//   { nom: "Kanditsioner", narx: 190000, kategoriya: "Mayishiy texnika", soni: 0 },
//   { nom: "Planshet", narx: 220000, kategoriya: "Elektronika", soni: 2 }
// ];


// function minNarxFilter(massiv, narx){
//   return massiv.filter(mahsulot => mahsulot.narx > narx && mahsulot.soni > 0);
// }
// console.log(minNarxFilter(mahsulotlar, 200000));




// function chegirmaQolla(massiv,chegirmaFoiz) {
//   const natija = massiv.map(tovar => {
//     tovar.narxi = tovar.narx *(1 - chegirmaFoiz / 100);
//     return tovar;
//   })
//   console.log(`chegirmali narxlar: ${chegirmaFoiz}%`, natija);
// }

// chegirmaQolla(mahsulotlar,15)

// // console.log(`chegirmali narxlar: ${chegirmaFoiz}%`, natija);




// function chiqarilganSana(massiv){
//   const natija = massiv.map(tovar => {
//     tovar.sana = '2026.01.' + Math.ceil(Math.random() * 31 + 1);
//     return tovar;
//   })
//   console.log('43' >  '310')
// }
// chiqarilganSana(mahsulotlar);



// //string interpolation - bu matn ichiga ozgaruvchi yoki ifodani joylash usuli
// //bunda` matn $ {ozgaruvchi} `



// const son = [];
// for(let i = 1; i < 100 , i ++) {
//   let tson = Math.random() * 100;
// }






// Shartlar:

// Agar son manfiy bo‘lsa → 0 qaytaradi

// Agar 1 xonali bo‘lsa → o‘sha sonni qaytaradi

// Agar 2 xonali bo‘lsa → raqamlarini almashtirib qaytaradi

// 58 → 85

// 75 → 57

// 28 → 82

// Shuning uchun natija:

// 85
// 57
// 82

// 3 xonali qismi hali yozilmagan

// Bu yerda sen 3 xonali sonni ham teskari qilishing kerak bo‘ladi.

// Masalan:

// 123 → 321

// 405 → 504

// 3 xonali uchun to‘liq kod:

// else if(son >= 100 && son <= 999) {
//   const son1 = Math.floor(son / 100);        // yuzlik
//   const son2 = Math.floor((son % 100) / 10); // o'nlik
//   const son3 = son % 10;                     // birlik
//   return son3 + "" + son2 + "" + son1;
// }

// Aslida bu mashq nimani o‘rgatadi?

// Bu mashq:

// Math.floor()

// % (modul)

// sonni bo‘lib raqamlarni ajratish

// string bilan ishlash

// shart operatorlari (if/else)

// ni o‘rgatish uchun berilgan




// function teskari(son) {
//   if(son < 0) {
//     return 0;
//   } else if(son < 10) {
//     return son;
//   } else if(10 <= son && son <= 99){
//     const son1 = Math.floor(son / 10);
//     // console.log(son1);
//     const son2 = son % 10;
//     // console.log(son2);
//     return son2 + "" + son1;
//   } else if(son >= 100 && son <= 999) {
    
//   }
// }

// console.log(teskari(58));
// console.log(teskari(75));
// console.log(teskari(28));
  






// function teskari(son) {
//   if (son < 0) {
//     return 0;
//   } else if (son < 10) {
//     return son;
//   } else if (10 <= son && son <= 99) {
//     const son1 = Math.floor(son / 10);
//     const son2 = son % 10;
//     return son2 + "" + son1;
//   } else if (son >= 100 && son <= 999) {
//     const son1 = Math.floor(son / 100);        
//     const son2 = Math.floor((son % 100) / 10); 
//     const son3 = son % 10;                     
//     return son3 + "" + son2 + "" + son1;
//   }
// }

// console.log(teskari(123));
// console.log(teskari(456)); 
// console.log(teskari(789)); 






//1.
let str = "javascript is very powerful";
let result = str.split(" ").reverse().join(" ");
console.log(result);


// //2.
// let str = "frontend";
// let result = str.split("").sort().join("");
// console.log(result);


// //3.
// let str = "45,12,89,3,27";
// let max = Math.max(...str.split(",").map(Number));
// console.log(max);



// //4.
// let str = "Ali,Vali,Sardor,Anvar";
// let result = str.split(",").sort().reverse().join(",");
// console.log(result);