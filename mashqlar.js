// //1. Juft va Toq sonlar
// //Massivda berilgan sonlardan juft va toq sonlarni alohida massivlarga ajrating.
// // Masala: [1, 2, 3, 4, 5, 6]
// // Natija: { juft: [2, 4, 6], toq: [1, 3, 5] }
// function juftToqlar(massiv) {
//     const juftlar = [];
//     const toqlar = [];
//     for (let i = 0; i < massiv.length; i++) {
//         if (massiv[i] % 2 === 0) {
//             juftlar.push(massiv[i]);
//         } else {
//             toqlar.push(massiv[i]);
//         }
//     }
//     console.log("Juft sonlar:", juftlar);
//     console.log("Toq sonlar:", toqlar);
// }
// juftToqlar([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

// //2. Musbat va Manfiy sonlar
// //Massivdagi musbat va manfiy sonlarni sanang va ularning yig'indisini toping.
// // Masala: [5, -3, 8, -1, 0, 2, -7]
// // Natija: { musbatSoni: 3, manfiySoni: 3, musbatYigindisi: 15, manfiyYigindisi: -11 }
// function musbatvamanfiysonlaryigindisi(){
//     const sonlar = [5,-3,8,-1,0,2,-7];
//     let musbat = [];
//     let manfiy = [];
//     for (let i = 0; i < sonlar.length; i++){
//         if(sonlar[i] > 0){
//            musbat.push(sonlar[i]);
//         } else {
//          manfiy.push(sonlar[i]);
//         }
        
//     }
//     console.log(musbat);
//     console.log(manfiy);
// }
// musbatvamanfiysonlaryigindisi();


// // 3. Eng katta va eng kichik son
// // Massvdagi eng katta va eng kichik sonni toping.
// // Masala: [12, 45, 3, 89, 23, 7]
// // Natija: { engKatta: 89, engKichik: 3 }

// function kattavakichiksontop(){
//     let engKichigi = massiv[0];
//     let engKattasi = massiv[0];
//     for(let i = 1; i< massiv.length; i++) {
//         if(massiv[i] < engKichigi){
//             engKichigi + massiv[i];
//         } if(massiv[i] < engKattasi){
//             engKattasi + massiv[i];
//         }
        
//     }
    
// }
// kattavakichiksontop(32,243,43,2556,65432431,1,23,45);



// function ikkixonalisonlar () {
//     const sonlar = [5,23,456,78,9,10,100];
//     let ikkixonalisonlar = []
//     for(let i = 0; i < sonlar.length; i++){
//         if(sonlar[i] > 9 && sonlar[i] < 100){
//             ikkixonalisonlar.push(sonlar[i]);
//         }
//     }
//     console.log(ikkixonalisonlar);
// }
// ikkixonalisonlar();




// Massivda berilgan sonlardan juft va toq sonlarni alohida massivlarga ajrating.
// Masala: [1, 2, 3, 4, 5, 6]
// // Natija: { juft: [2, 4, 6], toq: [1, 3, 5] }
// function juftToqlar(massiv) {
//   const juftlar = [];
//   const toqlar = [];
//   for(let i = 0; i < massiv.length; i++) {
//     console.log(massiv[i]);
//     if(massiv[i] % 2 === 0) {                                         
//       juftlar.push(massiv[i]);                        
//     } else {
//       toqlar.push(massiv[i]);
//     }
//   }
//   console.log(juftlar, toqlar)
// }

// juftToqlar([1, 2, 3, 4, 5, 6, 132, 341, 51])


// // Sonni 2 ga bo‘lamiz
// // agar qoldiq 0 bo‘lsa - juft
// // Aks holda - toq





// // 3. Eng katta va eng kichik son
// // Massvdagi eng katta va eng kichik sonni toping.
// // // Masala: [12, 45, 3, 89, 23, 1] ////////// 
// // // Natija: { engKatta: 89, engKichik: 3 }
// function engKattaVaKichik(massiv) {
//   let engKichigi = massiv[0]; // 12
//   let engKattasi = massiv[0];
//   for(let i = 1; i < massiv.length; i++) {
//     if(massiv[i] < engKichigi) {
//       engKichigi = massiv[i];
//     } 
    
//     if(massiv[i] > engKattasi) {
//       engKattasi = massiv[i];
//     }
//   }
  
//   console.log(engKichigi)
//   console.log(engKattasi)
// }
// engKattaVaKichik([12, 45, 113, 89, 23, 1])

// console.log([12, 45, 113, 1, 89, 23, 1])




// // 8. Darajalari
// // Har bir elementning kvadrati va kubi bo'lgan massiv yarating.
// // Masala: [2, 3, 4]
// // Natija: { kvadrat: [4, 9, 16], kub: [8, 27, 64] }
// function kvKub(massiv) {
//   const kvlar = [];
//   const kublar = [];
//   for(let i = 0; i < massiv.length; i++) {
//       kvlar.push(massiv[i]** 2); // 'dasd'  123
//       kublar.push(massiv[i] ** 3)
//   }
//   console.log(kvlar);
//   console.log(kublar)
// }

// kvKub([-5, 'salom', 456, 78, 9, 10, -12]);




// // 9. Nol elementlarni olib tashlash
// // Massivdagi barcha 0 qiymatli elementlarni olib tashlab, yangi massiv hosil qiling
// function nollarniOlibTashla(massiv) {
//   const yangiMassiv = [];

//   for (let i = 0; i < massiv.length; i++) {
//     if (massiv[i] !== 0) {
//       yangiMassiv.push(massiv[i]);
//     }
//   }

//   return yangiMassiv;
// }

// console.log(nollarniOlibTashla([0, 5, 0, 3, 8, 0, 1]));





// // 10. Teskari massiv
// // Massiv elementlarini teskari tartibda joylashtiring
// function teskariMassiv(massiv) {
//   const teskari = [];

//   for (let i = massiv.length - 1; i >= 0; i--) {
//     teskari.push(massiv[i]);
//   }

//   return teskari;
// }

// console.log(teskariMassiv([1, 2, 3, 4, 5]));


// /// to string  massivni vergul bilan ajratilgan matnga aylantiradi  
// const f = [100,3,310,1342,41,41,455,5,1000000];
// const n = 12344;
// console.log(f[0]);  // .at () > berilgan indexdagi elementni qaytaradi
// console.log(f.at(-1)) // > 31 > manfiy qiymatt berilgamda orqadan sanaydi


// // join > berilgan massivni parameter sifatida berilgan string bilan ajratib qaytaradi
// console.log(f.join('-'));


// // . pop() > massivni eng oxirgi elementni chiqazib yuboradi va osha elementni qaytaradi
// const chiqibKetganSon = f.pop();
// console.log(chiqibKetganSon)
// f.pop();
// f.pop().pop();
// console.log(f);


// // shift -> massiv eng boshidagi birinchi elementni olib tashlaydi va uni qaytaradi

// console.log(f.shift());
// console.log(f);



// // unshift() -> massiv boshiga yangi element qoshadi va massiv uzunligi qaytaradi
// const ismlar = ['jasur','bobur','asror'];
// ismlar.unshift('asil')
// console('ismlar:', ismlar);



// [5,4,3,2,1,1,2,3,4,5] -> """push,shift,join"""

// function joinnumbers(son) {
//   const natija = [];
//   for(let i = 1; i <= 5; i ++){
//     natija.unshift(i);
//     natija.push
//   }
//   console.log(natija.join('-'))

// }
// joinnumbers()

// 30
// d
// 5
// [ 1, 2, 3, 4 ]
// bir
// [ 'ikki', 'uch' ]
// [ 1, 2, 3 ]
// 2025-12-01
// olma & banan
// 3
// [ 1, 2, 3 ]




// // 1.
// const arr1 = [1, 2, 3, 4];
// console.log(arr1.toString()); 
                                          

// // 2. 
// const words = ['Salom', 'dunyo'];
// console.log(words.join(' ')); 


// // 3. 
// const nums = [10, 20, 30, 40];
// console.log(nums.at(2)); 


// // 4. 
// const chars = ['a', 'b', 'c', 'd'];
// console.log(chars.at(-1)); 

// // 5.
// const stack = [1, 2, 3, 4, 5];
// stack.pop();
// console.log(stack);  


// // 6.
// const qator = ['bir', 'ikki', 'uch'];
// const shifted = qator.shift();
// console.log(shifted); 
// console.log(qator);   



// // 7. 
// const list = [2, 3];
// list.unshift(1);
// console.log(list); 



// // 8. 
// const dateParts = ['2025', '12', '01'];
// console.log(dateParts.join('-')); 



// // 9. 
// const fruits = ['olma', 'banan', 'nok'];
// fruits.pop();
// console.log(fruits.join(' & ')); 


// // 10. 
// const arr2 = [3];
// console.log(arr1.unshift(2,3))
// console.log(arr2.length)     




// // toString — massivni vergul bilan ajratilgan satrga aylantiradi

// // join — massiv elementlarini berilgan belgi bilan birlashtirib satr qiladi

// // stack — oxiridan qo‘shish/o‘chirish (LIFO ) tamoyiliga asoslangan massiv

// // at — indeks bo‘yicha elementni oladi (manfiy indeks ham ishlaydi)

// // pop — massivning oxirgi elementini o‘chirib, uni qaytaradi

// // removed — pop orqali o‘chirilgan elementni saqlovchi o‘zgaruvchi

// // shift — massivning boshidagi elementni o‘chirib, uni qaytaradi

// // shifted — shift orqali o‘chirilgan elementni saqlovchi o‘zgaruvchi

// // unshift — massiv boshiga yangi element(lar) qo‘shadi


// // concart ->   massivlarni birlashtirib yangi hosil bolgan massivmi qaytaradi
// const massiv1 = [ 1,2,3];
// const massiv2 = [4,5,6];
// const massiv3 = massiv1.concat(massiv2);
// console.log(massiv1);
// console.log(massiv2);
// console.log(massiv3);
// const yangimassiv = massiv3.concat('salom')
// console.log(yangimassiv3)
// const massiv4 = massiv1.concat(massiv2,yangimassiv3,[123]);

// console.log(massiv4);

// //massivli massivlar 
// const son = [[100, 101,102], [200,201,202],[500,600]];
// console.log(son[2].length);
// const darajalar = [];



// //slice(satrt,end)-> massivni start indeksdan boshlab end indeksgacha bolgan
// // elementlarni kesib yangi massiv yaratadi
// const mevalar = ['banan','kivi','ananas','olma','anor','nok'];
// const meva3 = mevalar.slice(2, 6)  //4 dan boshlab 6 gacha lekn  6 ni olmaydi 



// // indexOf -> berilgan qaiymatni indeksini qaytaradi, agar topolmasa -1 qaytaradi
// console.log(mevalar.indexOf('nok'))

// //lastindexOf -> berilgan qiymatni oxiridan boshlab qidiradi
// //indeksni qaytaradi
// console.log(mevalar.lastIndexOf('banan'))



// function oxirgiindeksniTop(massiv, meva){
//     if(!massiv.includes(meva)){
//         console.log("Bunday meva mavjud emas!", -1);
//         return;
//     }
//     console.log('start:')
//     for(let i = massiv.length -1; i >= 0 ; i++){
//         if(meva === massiv[i]){
//             console.log(meva, 'indeksi', i);
//             break;
//         }
//     }
// }

// indeksniTop(['banan', 'nok', 'ananas', 'olma', 'anor', 'nok','banan'],'tarvuz')



// // concart ->   massivlarni birlashtirib yangi hosil bolgan massivmi qaytaradi
// //slice(satrt,end)-> massivni start indeksdan boshlab end indeksgacha bolgan
// // elementlarni kesib yangi massiv yaratadi
// // indexOf -> berilgan qaiymatni indeksini qaytaradi, agar topolmasa -1 qaytaradi
// //lastindexOf -> berilgan qiymatni oxiridan boshlab qidiradi
// //indeksni qaytaradi
// //includes() — berilgan qiymat bor-yo‘qligini tekshiradi.

///////////////////////////////////////////////////////////////////////////////

// // 1 -- masala
// const arr = ['a', 'b', 'start', 'c', 'd', 'e'];
// const startindex = arr.indexOf('start');
// let natija = [];
// if(startindex !== -1) {
//  natija = arr.slice(startindex+1);
// }
// console.log(natija); 



// // 2 -- masala
// const nums = [1, 2, 0, 3, 4, 0, 5, 6];
// const oxirgiIndex = nums.lastIndexOf(10);
// let natija1 = [];
// if(oxirgiIndex !== -1) {
//  natija1 = arr.slice(startindex+1);
// }
// console.log(natija1);




// // 3 -- masala
// const admins = ['admin', 'superadmin'];
// const users = ['Ali', 'Vali', 'Soli'];
// const users2 = ['Jonibek', 'Diyor'];

// //1 - usul
// for(let i = 0; i < users.length; i++){
//     admins.push(users[i]);
// }
// console.log(admins);
// //2 - usul
// const hammasi = users.concat(users2);
// console.log(hammasi);
// console.log(admins);

// console.log(result);




// 3 -- masala
// const arr1 = ['a','x','b','c','x','d','e'];

// const birinchi = arr1.indexOf('x');
// const ikkinchi = arr1.lastIndexOf('x');
// let natija2 =  [];
// natija2 = arr1.slice(birinchi+1,ikkinchi);

// console.log(natija2);





// const robot = {
//     ism: 'Robo Pro Max',
//     yosh: 24,
//     rang:'qora'
// };
// console.log( robot);
// //yangi xususiyat qoshish usuli
// robot.manzil = {
//     davlat:'Xitoy',
//     shahar:'Pekin'
// };
// console.log(robot)

// //kalit orqaliqiymatni olish
// const massiv = [11,12,13,14,15];
// console.log(massiv[0]);


// console.log(robot.ism);
// console.log(robot.yosh);
// console.log(robot.manzil.davlat);
// //xususiyat olish 2 - usul
// console.log(robot['rang'])

// robot.toliqIsm = function() {
//     const ism = 'dilshod';
//     robot.toliqIsm = function() {
//         return this.ism + " " + this.familya;
//     }
// }

// console.log(robot.toliqIsm());


// const men = {
//     ism: 'Ulugbek',
//     familya: 'Abduraxmonov',
//     tugulganyil: 2008,
// };
// men.yoshYil = function() {
//     return 2026  -  this.tugulganyil;
// }


// console.log(men.yoshYil());



// // Obyekt.values – (x) obyektni qiymatlarini masiv qilib qaytardi
// console.log(Object.values(men));

// // object.entries() – berilgan obyektni har bir elementni kalit va qiymatini massiv qilib qaytaradi
// console.log(Object.entries(men));


// const son = 1234;
// console.log(typeof son.toString());
// console.log(typeof JSON.stringify(men))







// // 1. Math.round — sonni eng yaqin butun songa yaxlitlaydi
// let a = 4.5;
// console.log(Math.round(a)); 


// // 2. Math.floor — sonni pastga qarab yaxlitlaydi
// let b = 7.9;
// console.log(Math.floor(b)); 


// // 3. Math.ceil — sonni yuqoriga qarab yaxlitlaydi
// let c = 3.2;
// console.log(Math.ceil(c)); 


// // 4. Math.trunc — kasr qismini olib tashlab, faqat butun qismini qaytaradi
// let d = -5.7;
// console.log(Math.trunc(d));


// // 5. Math.abs — manfiy sonni musbatga aylantiradi
// let e = -12;
// console.log(Math.abs(e)); 


// // 6. Math.sign — sonning ishorasini aniqlaydi
// // musbat bo‘lsa 1, manfiy bo‘lsa -1, nol bo‘lsa 0
// let f = -8;
// console.log(Math.sign(f)); 


// // 7. Math.pow — sonni darajaga ko‘taradi (x ning y-darajasi)
// let x = 2;
// let y = 4;
// console.log(Math.pow(x, y)); 


// // 8. Math.sqrt — sonning kvadrat ildizini hisoblaydi
// let g = 25;
// console.log(Math.sqrt(g)); 


// // 9. Math.min — berilgan sonlar ichidan eng kichigini topadi
// let h = 3, i = 7, j = 1;
// console.log(Math.min(h, i, j)); 


// // 10. Math.max — berilgan sonlar ichidan eng kattasini topadi
// let k = 4, l = 9, m = 2, n = 6;
// console.log(Math.max(k, l, m, n)); 


// // 11. Math.min + Math.max — eng kichik va eng katta sonni topadi
// let o = 10, p = 5, q = 8;
// console.log(Math.min(o, p, q)); 
// console.log(Math.max(o, p, q)); 


// // 12. Math.random — 0 dan 10 gacha bo‘lgan tasodifiy butun son chiqaradi
// let r = Math.floor(Math.random() * 11);
// console.log(r);


// // 13. Math.random — 1 dan 10 gacha bo‘lgan tasodifiy butun son chiqaradi
// let s = Math.floor(Math.random() * 10) + 1;
// console.log(s);


// // 14. Math.abs + taqqoslash — sonni musbatga aylantirib taqqoslaydi
// let t = -15;
// let absT = Math.abs(t);
// if (absT > 10) {
//   console.log("Katta");
// } else {
//   console.log("Kichik");
// }


// // 15. Math.sqrt + Math.round — ildiz olib, natijani yaxlitlaydi
// let u = 20;
// let result = Math.round(Math.sqrt(u));
// console.log(result);




// 5
// 7
// 4
// -5
// 12
// -1
// 16
// 5
// 1
// 9
// 5
// 10
// 9
// 5
// Katta
// 4





// const Math = {
//   pi: 3.14
// // }
// console.log(Math.E);
// console.log(Math.pi);


// //Math.round(x) -> x eng yaqin bolgan butun songa yaxlitlaydi
// const x = 4.2;
// const y = 4.7;
// const z = 4.5;
// console.log(Math.round(x), Math.round(y), Math.round(z));
// //Math.ceil(x) -> x ni undan yuqoridagi eng yaqin butun songa yaxlitlaydi
// const a = -4.000001;
// const b = -4.999;
// console.log(Math.ceil(a), Math.ceil(b))
// // Math.floor(x) -> x ni undan pasdagi eng yaqin butun songa yaxlitlaydi
// console.log(Math.floor(a),Math.floor(b))
// // Math.trunc() -> kasr qiymatni kesib tashlaydi
// console.log(Math.trunc(a), Math.trunc(b))
// // Math.sign(x) -> agar x son musbat bolsa 1 qaytaradi, manfiy bolsa -1
// console.log(Math.sign(123))
// if(Math.sign(a) === 1){
//   console.log('bu son musbat')
// } else {
//   console.log('bu son manfiy')
// }


// //    Math.pow(x,y) ->  x ni y darajasini oshirish uchun
// console.log(Math.pow(-4, -3), 4 ** -3);



// for(let i = 1; i < 10; i ++) {
//   console.log(Math.pow(9,i))
// }

// // Math.sqrt(x) -> ni kavadrat ildizni chiqazadi, 4 -> 2, 9 -> 3 , 81 -> 9
// console.log(Math.sqrt(99))
// // Math.abs(x) -> ni musbat aylantiradi
// console.log(Math.abs(-99))
// // Math.min() -> berilgan qiymatni ichidan eng kichgini qaytaradi
// // Math.max() -> berilgan qiymatni ichidan eng kattasini qaytaradi
// console.log(Math.min(12,321,35,36,322,63232432,63,4264324236,3352));
// console.log(Math.max(1,23453,24346,543,5,3,3,42,4,563,464,52,346,6,46));
// const massiv = [12,3,21,5,5,2,2,2,44,7,2,5,545];
// console.log(Math.min(...masviv));
// console.log(Math.max(...massiv));
// // mMath.random()-> 0 va 1 oraliqida tasodifiy son chiqaradi
// console.log(Math.random());
// console.log(Math.random());


// function tasodifiySon(){
//   let massiv = [];
//   for(let i = 0; i < 100; i ++){
//     massiv.push(Math.round(Math.random() * 100));
//   }
//   console.log(massiv)
// }
// tasodifiySon();


// //1.
// 7


// //2.
// 5

// //3.
// 7


// //4.
// -3



// //5.
// -3
// -2
// -3
// -2



// //1.
// let random10 = Math.floor(Math.random() * 10) + 1;
// console.log(random10);
// //2.
// let a = Math.floor(Math.random() * 100) + 1;
// let b = Math.floor(Math.random() * 100) + 1;

// let max = Math.max(a, b);

// console.log(a, b, max);
// // 3.
// let x = Math.floor(Math.random() * 50) + 1;
// let y = Math.floor(Math.random() * 50) + 1;
// let z = Math.floor(Math.random() * 50) + 1;

// let min = Math.min(x, y, z);

// console.log(x, y, z, min);

// //4.
// let arr = [];
// for(let i = 0; i < 5; i++){
//     arr.push(Math.floor(Math.random()*90)+10);
// }
// let min1 = Math.min(p,q);



// //oq funksiya -> arrow function
// const kopaytir = (a,b) => {
//     console.log('Bu kopaytma!!');
//     return a * b;
// }
// console.log(kopaytir(10,5));


// const bolish = (a,b) => {
//     console.log('Bu bolidh!!');
//     return a / b;
// }
// console.log(bolish(10,5));


// const ayir = (a,b) => {
//     console.log('Bu ayirish!!');
//     return a - b;
// }
// console.log(ayir(10,5));


// const qoshish = (a,b) => {
//     console.log('Bu qoshish!!');
//     return a + b;
// }
// console.log(qoshish(10,5));



// //
// let ismlar = ['Erlan','Jonibek','Diyor','Asilbek','Dilmurod','Ahmad','Shaxmat','Ozodbek','Ural'];
// console.log(ismlar.includes('ali'));

// //filter() – massivlarni shartga moslab elementlarni ajratib olish uchun ishlatiniladigan metod
// const filterlangan = ismlar.filter((ism) => ism.includes('a'))
// console.log(filterlangan);

// const  sonlar = [];
// for(let i = 1; i < 10; i++){
//     const son = Math.round(Math.round(Math.random() * 100));
//     sonlar.push(son);
// }
// console.log(sonlar);

// const juftlar = sonlar.filter(son => son % 2 === 0);
// console.log('juft sonlar:' , juftlar)


// const toqlar = sonlar.filter(son => son % 2 === 1);
// console.log('toq sonlar:' , toqlar)



///////////////////////////////////////////////////////////////////////////////////


// const mahsulotlar = [
//     {nomi: "noutbook", narxi: 80000 },
//     {nomi: "TV", narxi:150000},
//     {nomi: "kampyuter", narxi: 120000},
//     {nomi: "planshet", narxi: 90000 },
//     {nomi: "naushnik", narxi:200000},
//     {nomi: "telefon", narxi: 130000}
// ];

// // function qimmatMaxsulotlar(maxsulotlar,minNarxi) {
// //     
    
// // }
// // qimmatMaxsulotlar(maxsulotlar,100000)




// function maxsulotnominitop(maxsulotlar,qidiruv) {
//     const natija = maxsulotlar.filter(maxsulot => maxsulot.nomi.includes(qidiruv));
//     console.log(natija);
// }
// maxsulotnominitop(mahsulotlar, 'telefon')


// //js setlar (toplamalr) - takrorlanmaydiga qiymatlar toplami
// const massiv = [1,1,1,1,11,12,2,3,3];
// console.log(massiv);

// const myset = new Set(massiv);
// console.log(typeof myset);
// console.log(myset);

// const ismlar = new Set(['ali','ali','ali'])
// console.log(ismlar);

// //add(x) – toplam oxiriga yangi element qoshadi
// ismlar.add('murod');
// console.log(ismlar)




// //has(x) – element bor bolsa true qaytaradi yoq bolsa false
// console.log(ismlar.has('alisher'));
// console.log(ismlar.has('ali'));



// //delete(x) – agar x setda mavjud bolsa chiqazib yuboradi.
// console.log(ismlar);
// ismlar.delete('ali')
// console.log(ismlar);


// //Elementni ochirish uchun delete()
// ismlar.clear()
// console.log(ismlar);


// //set hajmi(size)
// const s = new Set([1,2,3]);
// console.log(s.size)


// //arraydan dublicate larni olib tashlash
// const arr = [1,1,2,3,4,4,5];
// const unique = [...new Set(arr)]



// const sozlar = "arra";
// const unique2 = [...new Set(sozlar)]
// console.log(unique2); 


// const salom = "salomm";
// const unique3 = new Set(salom)
// console.log(unique3)



// const uniqueElements  = (massiv) => {
//     const set = new Set(massiv);
//     console.log('takrorlanmaydigan elementlar soni:', set.size);    
// }
// oqfunk([1,2,2,3,4,4,4,5,5])




// const uniqueElements1  = (massiv) => {
//     const set = new Set(massiv);
//     console.log('ismda qatnashgan sozlar shuncha:', set.size);    
// }
// uniqueElements1("Erlannnn")



// //map () xarita  -  bu kalit qiymat juftliklarni saqlaydigan malumotlar tuzulmasi(data structures)
// const xarita = new Map();

// // get() – mapda kalit orqali malumot olish uchun ishlatilinadi
// console.log(xarita.get(102));

// //has(X) – kalit orqali element bor yoqligini tekshiradi
// console.log(xarita.has(10));
// console.log(xarita.has(120));



// function rimga01 (son){
//     const map = new Map();
//     map.set(1, "I" );
//     map.set(2, "II");
//     map.set(3, "III");
//     map.set(4, "IV");
//     map.set(5, "V");
//     map.set(6, "VI");
//     map.set(7, "VII");
//     map.set(10, "X");
//     map.set(8, "VIII");
//     map.set(9, "IX");
//     if(son > 10) {
//         console.log(son, 'rim raqamida:', map.get(10) + map.get(son % 10))
//     } else {
//         console.log(son, 'rim raqmida: ', map.get(son))
//     }
// }


// rimga01(10);
// rimga01(17);








// const sonlar = [5,10,15,12,20,19,99];

// console.log('5 ga bolinadigan sonalr', sonlar.filter(son => son% 5 === 0));



// const map = new Map()
// //map -> har bir elementni ozgartiradi
// console.log('+1,', sonlar.map(son => son * 2))



// const yangiMassiv = [];
// for(let i = 0; i < sonlar.length; i++) {
//     yangiMassiv[i] = sonlar[i] + 1;
// }
// console.log(yangiMassiv)


// const odamlar = [
//   {
//     ism: 'dilshod',
//     yosh: 18
//   },
//   {
//     ism: 'sarvar',
//     yosh: 23
//   },
//   {
//     ism: 'jamshid',
//     yosh: 15
//   }
// ]
// console.log('+1,', odamlar.map(odam => {
//     odam.yosh = odam.yosh + 1;
//     odam.davlat = "O'zbekiston"
//     odam.poytaxt = "Toshkent"
//     return odam;
// }))



//string interpolation - bu matn ichiga ozgaruvchi yoki ifodani joylash usuli
//bunda` matn $ {ozgaruvchi} `



// const son = [];
// for(let i = 1; i < 100 ; i ++) {
  // let tson = Math.random(math.0 * 100);
//   son.push(tson);
// }
// console.log(son);









// const son = [];
// for (let i = 1; i < 100; i++) {
//     let tasodifiySon = Math.random() * 100;
//     son.push(Math.floor(tasodifiySon))
// }
// console.log(son);

// const bitta = son.some((nomalum) => nomalum === 1);
// console.log(bitta);

// const harf = son.every((nomalumA) => nomalumA === 1);
// console.log(harf);



// if( } ) {
//   console.log("bu ishlaydi");
// }else{
//   console.log("bu ishlamaydi")
// }



// const massiv = [5,undefined,null,'salom',[],NaN,false ,true];
// const filterlamasiv = massiv.filter(nom => nom);
// console.log(Boolean(massiv))
// console.log(massiv.filter(son => Boolean(nom)))


// let qoshish = 5 - "4";
// console.log



// let ozgaruvchi = "523";
// console.log(typeof ozgaruvchi)
// console.log(parseInt(ozgaruvchi));
// console.log(Number(ozgaruvchi));
// console.log(!! "salom")


// // funksiya  luboy son qabul qilsi teskari qilsin faqat
// function teskariSon(son) {
// let son = 123;  
//   if(son > 0);{
//     return(0);
//   }
// }
// teskariSon();





// let son = 123;
// let teskarison = 0;
// while (son > 0) {
//     let qoldiq = son % 10;
//     teskariSon = son * 10 + qoldiq;
//     son = Math.floor(son / 10);
// }
// console.log(teskarison);







// function teskari(son) {
//   if(son < 0) {
//     return 0;
//   } else if(son < 10) {
//     return son;
//   } else {
//     const son1 = Math.floor(son / 10);
//     // console.log(son1);
//     const son2 = son % 10;
//     // console.log(son2);
//     return son2 + "" + son1;
//   }
// }

// console.log(teskari(58));
// console.log(teskari(75));
// console.log(teskari(28));








// function teskari(son) {
//   if(son < 0) {
//     return 0;
//   } else if(son < 10) {
//     return son;
//   } else if (10 <= son && son <= 99){
//     const son1 = Math.floor(son / 10);
//     // console.log(son1);
//     const son2 = son % 10;
//     // console.log(son2);
//     return son2 + "" + son1;
//   }
// }

// console.log(teskari(581));
// console.log(teskari(700));
// console.log(teskari(280));



// const user = {
//   ism: 'dilmurod',
//   Yosh: 24,
//   Davlat: 'uzb'
// }
// //object destructuring – obyektni buzish
// const {ism , yosh } = user;
// console.log(ism,yosh)
// const massiv = [1,2,3,4,5,6, 9];


// /// ... - spread operatori
// console.log(...massiv)



//settimeout -- biron bir ishni malum bir vaqt otkazish uchun ishlatailadi 


//sintaks ; tuzilishi
// setTimeout(function, vaqt(millisekunlarda));
console.log("1");
setTimeout(() => {
  console.log("2");
}, 1);
console.log("3")


// java script settime out bilan ishlayotgan funksiyani tugashini kutib otirmaydi keyingi qatorga otib ketadi
// setinteral bu malum bir ishni biron bir vaqt oraligida qayta qayta bajarish uchun ishlatiladi