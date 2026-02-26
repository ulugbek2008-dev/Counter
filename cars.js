const cars = ['Matiz','Tico','Nexia','Damas','Spark'];
console.log(cars.length);
console.log(cars);
console.log(cars[4]);
//masiv elementni uzgartirish

cars[4] = 'malibu';
console.log(cars);
cars[9] = 'BMW';
console.log(cars);
console.log(cars.length);
//massiv oxirga yangi element qoshish
cars.push('mers')
cars.push(1234)
console.log(cars);

// const sonlar = [];
// for(let i = 0; i <= 10; i++){
//     sonlar.push(i);
// }

// console.log(sonlar);


// for(let i = 0; i < sonlar.length; i++){
//     sonlar[i] = sonlar[i] ** 2;
// }

// console.log(sonlar)


// const sonlar = [];
// for(let i = 0; i <= 10; i++) {
//     sonlar.push(i);
// }

// console.log(sonlar);


const masive1 = [4,8,12,16];
masive1[16]= 4;
console.log(masive1);





const sonlar = [];
for(let i = 1; i <= 20; i++){
    sonlar.push(i ** 2) ;
}

console.log(sonlar);


const ismlar = ['Toshpolat','Aziz','Nortoy','Gulchabchab','Teshavoy'];
for(let i = 0; i < ismlar.length; i++){
    console.log(ismlar[i].length );
}


const ismlark = ['Toshpolat','Aziz','Nortoy','Gulchabchab','Teshavoy'];
for(let i = 0; i < ismlark.length; i++){
    console.log(ismlark[i].toloUpperCase());
}