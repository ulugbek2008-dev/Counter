// function jufttoqlargaajrat(){
//     let sonlar =[1,2,3,4,5,6,7,8,9,10];
//     let juftlar = [];
//     let toqlar = [];
//     for(let i = 0; i < sonlar.length; i++){
//         if (sonlar[i] % 2 === 0){
//             juftlar.push(sonlar[i])
//         } else {
//             toqlar.push(sonlar[i])
//         }
        

//     }
//     console.log(juftlar);
//     console.log(toqlar);
// }

// jufttoqlargaajrat();


// function musbatvamanfiysonlaryigindisi(){
//     const sonlar = [5,-3,8,-1,0,2,-7];
//     let musbatsum = 0;
//     let manfiysum = 0;
//     for (let i = 0; i < sonlar.length; i++){
//         if(sonlar[i] > 0){
//             musbatsum = musbatsum + sonlar[i];
//         } else {
//             manfiysum = manfiysum + sonlar[i];
//         }
//     }
//     console.log(musbatsum);
//     console.log(manfiysum);
// }
// musbatvamanfiysonlaryigindisi()


// function kottavakichikson() {
//     let son = [12,45,3,89,23,7];
//     let engkichikson = 100;
//     let engkattason = 0;
//     for (let i = 0; i < son.length; i++) {
//         if (engkichikson < son[i]) {
//             engkichikson = son[i];
//         } 
//         if (engkattason < son[i]){
//             engkattason = son[i];
//         }
//     }

//     console.log(engkichikson);
//     console.log(engkattason);
// }




// function beshkara(){
//     const sonlar = [10,23,15,47,30,8];
//     let beshkara=[]
//     for (let i = 0; i < sonlar.length; i++){
//         if (sonlar[i]%5 ===0){
//             beshkara.push(sonlar[i])
//         }
//     }
//     console.log(beshkara);
// }
// beshkara()







// function kvvakub() {
//     const sonlar = [2,3,4,5,6,7];
//     let kvadrad = [];
//     let kub = [];
//     for (let i = 0; i < sonlar.length; i++) {
//         kvadrad.push(sonlar[i] 2);
//         kub.push(sonlar[i] 3);
//     }
//      console.log('kvadrad va kub');
//     console.log(kvadrad);
//     console.log(kub);
// }
// kvvakub()


// function massivlarnisolishtirish (massiv1,massiv2){
//     let massiv1sum = 0;
//     let massiv2sum = 0;
//     for (let i = 0; i <massiv1.length; i++){
//         massiv1sum = massiv1sum + massiv1[i];
//     }
//     for (let a = 0; a <massiv1.length; a++){
//         massiv2sum = massiv2sum + massiv2[a];
//     }
//     console.log(massiv1);
//     console.log(massiv2);
// }
// massivlarnisolishtirish ([2,3,4,5,6],[1,2,3,4,5])





// function ikkixonalisonlar () {
//     const sonlar = [5,23,456,78,9,10,100];
//     let ikkixonalisonlar = []
//     for(let i = 0; i < sonlar.length; i++){
//         if(sonlar[i] > 9 && sonlar[i] < 100){
//             ikkixonalisonlar.push(sonlar[i]);
//         }
//     }
//     console.log(ikkixonalisonlar)
// }
// ikkixonalisonlar()


// function maxandmin(massiv) {
//     massiv = ['salom','alla','ksjsid','jdduedhud']
//     let min = 100;
//     let max = 0;
//     for (let i = 0; i < massiv.length; i ++){
//         if ( massiv[i].length < min ){
//             min = massiv[i].length;


//         }
//         if ( massiv[i].length > max ){
//             max = massiv[i].length;
//         }


//     }
//     console.log(min);
//     console.log(max)
    
// }

// maxandmin();




// function findmid () {
//     let massive = ['salom','alik','jonibek','js','HTML','Css',123,true,false];
//     for (let i = 0; i < massive.length; i++) {
        
//     }
    
// }
// findmid();






// let robot = {};
// robot.yosh = 1234;
// robot.ism = 'XIngPin';


// robot.manzil = {
//     davlat: 'Xitoy',
//     shahar: 'Pekin'
// }


// console.log(robot,robot.manzil,robot.manzil.davlat)
// console.log(Math.PI)
// // console.log(Math.round())

// console.log(Math.E)
// console.log(Math.)



// let x = -2.1; 
// console.log(Math.round(x)); // eng yaqinn butun songa yaxlitlaydi
// console.log(Math.ceil(x)); // doim yuqoriga yaxlitlaydi
// console.log(Math.floor(x)); // doim pastga yaxlitlaydi
// console.log(Math.trunc(x)); // faqat butun qismini oladiconsole.log(Math.round(x)); 
// console.log(Math.sign(x)); 





// function musbatyokimanfiy(son) {
//     if(Math.sign(son) === -1) {
//         console.log('Manfiy')
//     } else if (Math.sign(son) === 1) {
//         console.log('Musbat')
//     } else if (Math.sign(0) === 0)
//         console.log('0')
        
    
// }

// musbatyokimanfiy(100);





// let  x = 0.925;
// console.log(Math.round(x))


// x = 23.9999999999;
// console.log(Math.floor(x));






// const massiv = [ 12.12];
// for (let i = 0; i < massiv.length; i++) {
//     console.log('round:', Math.round(massiv[i]));
//     console.log('floor:', Math.floor(massiv[i]));
//     console.log('ceil:', Math.ceil(massiv[i]));
//     console.log('trunc:', Math.trunc(massiv[i]));
// }






// let manfiyCnt = 0 , musbatCnt = 0;
// const arr = [21,23,-34,46,-72,-90];
// for (let i = 0; i < arr.length; i ++) {
//     if(Math.sign(arr[i]) === 1) musbatCnt++;
//     else if(Math.sign(arr[i]) === -1) manfiyCnt
// } 
// console.log(manfiyCnt,musbatCnt);



// for (let i = 0; i < arr.length; i ++) {
//     console.log("Pow :", Math.pow(arr [i], 46));
// }



// let sonlar = []
// for ( let i = 0; i < 11; i++){
//     sonlar.push(Math.ceil(Math.random()*10));
// }
// console.log(sonlar);


// console.log(Math.min(...sonlar));
// console.log(Math.max(...sonlar));





function yoshTekshir(yosh) {
    if (yosh < 7  && yosh > 0 ){
        console.log('Bogcha bolasi')
    } else if (yosh >= 7 && yosh <= 17){
        console.log('Maktab oquvchisi!')
    }else if (yosh > 18 && yosh > 60){
        console.log('Katta yosh')
    }else if (yosh > 60 ){
        console.log('Nafaqa')
    } else {
        console.log('Notogri yosh')
    }
}

yoshTekshir(-77)





function juftSonlar(son) {
    if(son < 0){
        console.log('Son manfiy')
        return
    }
    while(son > 0) {
        if(son % 2 === 0){
            console.log(son , 'juft son')
        } else{
            console.log(son, 'toq son!')
        }
        son--;
    }
}

juftSonlar(13);



function kattasiniTop(son1,son2,son3) {
    if (son1 < son2 && son1 < son3) {
        console.log(son1);
    } else if (son2 < son1 && son2 < son3){
        console.log(son2);
    } else if (son3 < son1 && son3 < son2) {
        console.log(son3);
    } else {
        console.log('teng sonlar')
    }
}

kattasiniTop(5,8,9)



function karra(son, daraja) {
    const kv = son  ** daraja;
    return kv;
}
console.log(karra(2,2));




function teskariSanoq(teskari){
    while(teskari > 0){
        console.log(teskari);
        teskari-- ;
    }

    while(teskari > 0){
        console.log(teskari);
        teskari++ ;
    }
}

teskariSanoq(-15);



//🔹 9. 3 ga bo‘linish tekshiruvi
// Sharti:
// Funksiya bitta son qabul qilsin
// Agar son 3 ga bo‘linsa → "3 ga bo‘linadi"
// Aks holda → "Bo‘linmaydi"

function bolinish(son){
    if(son % 3 === 0){
        console.log('3 ga bolinadi');
    } else {
        console.log('qolgani bolinmaydi');
    }

}

bolinish(9)



// 🔹10. Bahoni tekshiruvchi (if / else)

// Sharti:

// Funksiya bitta son qabul qilsin (baho)

// Agar baho:

// 5 bo‘lsa → "A'lo"

// 4 bo‘lsa → "Yaxshi"

// 3 bo‘lsa → "Qoniqarli"

// 2 yoki 1 bo‘lsa → "Yomon"

// Natijani console.log qilsin

// Agar noto‘g‘ri baho kiritilsa → "Xato baho"


function bahoniTekshir(ball){
    if (ball === 5) {
        console.log('Alo');
    } else if (ball === 4){
        console.log('Yaxshi')
    }else if (ball === 3){
        console.log('Qoniqarli')
    }else if (ball === 2){
        console.log('Yomon')
    }else {
        console.log('XAto baho')
    }
}

bahoniTekshir(2)




function oxirgiRaqam(son) {
    let oxir = 0;
    if (son > 0) {
        oxir = son % 10;
    } else {
        oxir = 0 - son % 10
    }
    console.log(oxir);
}
oxirgiRaqam(54510);




function oraliqSana(son1,son2) {
    for(let i = son1; i < son2; i++ ){
        counter++;
    }
    console.log(counter)
}
oraliqSana(2,7);


function raqamlarSoni(son) {
    console.log();
    son = son + '';
    console.log(typeof son);
    console.log(son.length);
}
raqamlarSoni(54554);



function numberSum(son){
    if(son.toString().length === 1){
        console.log(son)
    }else if(son.toString().length === 2){
        console.log(son % 10 + son / 10)
    }

}
numberSum(3);
numberSum(12);


function nolBormi(son) {
    const nol = son.toString().includes('0');
    if (nol){
        console.log('0 bor');
    } else {
        console.log('0 yoq');
    }
}
nolBormi(765432435678);