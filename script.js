// console.log före blocket 
console.log(variableVar); //ger undefined 
//console.log(variableLet); //ger felmeddelande
//console.log(variableConst); //ger felmrddelande
/* 
Reflektion: 
När jag försöker använda variabler innan de är deklarerade händer olika saker beroende på om jag använder var, let eller const.
var hoistas och får automatiskt värdet undefined eftersom den är inte deklrerat än. Därför kraschar inte programmet, men jag får "undefined".
Let och const får användas innan de är deklarerat, så får jag ett felmeddelande.
*/

// Variabler var, let och cont i blocket {}
{
    var variableVar = 1;
    let variableLet = 2;
    const variableConst = 'Ghalia';

    //console.log inne i blocket
    console.log(variableVar); //funkar
    console.log(variableLet); //funkar 
    console.log(variableConst); //funkar

}

//console.log efter blocket
console.log(variableVar); // funkar, var är inte blockscope
//console.log(variableLet); // ger frlmedelande
//console.log(variableConst); ///ger felmedelande 

/* 
Reflektion: 
inne i blocket fungerar alla variabler eftersom de är deklererade.
Efter blocket ser jag skillnaden mellan dem:
var är inte block-scope, vilket betyder att den fortfarande fungerar utanför blocket.
let och const är däremot block-scope, så de fungerar bara inne i blocket och ger felmeddelande om jag försöker använda dem utanför.
*/

//jämförelser
console.log('3' == 3); //true
console.log('3' === 3); //false

console.log(null == undefined); //true
console.log(null === undefined); //false

console.log(NaN === NaN); //false

/*
Reflektion:
NaN: betyder ett ogiltigt värde.
undefined: inget tilldelade värde (värde saknas). 
null: ett avsiktligt tomt värde. 

genom == blir true pga att sträng '3' ändras till talet 3 innan jämförelsen 
medan === är strikt jämförelse som jämförar datatyp och värde Därför blir '3' === 3 false eftersom en är sträng och den andra är ett nummer.
Samma sak gäller null och undefined: null == undefined är true pga en specialregel,
men null === undefined är false eftersom typerna är olika. 
NaN aldrig är lika med sig själv därför NaN === NaN blir false.
*/

//ternary operator 
let x; //undefined variabel 
console.log(x ? 'truthy' : 'falsy') //falsy

/*
Reflektion:
när man skriver ett värde ensamt i en ternary operator omvandlas det automatiskt till true eller false, det kallas truthy eller falsy.
I mitt test blev undefined falsy.
*/

//global variabel 
let name = 'Bissan';

//funktion greet 
function greet(name){
    console.log("Inuti funktionen:", name);
    return 'Hej ' +  name; 
}

/*
Reflektion:
Det finns tre sätt att skapa funktion i JavaScript: funktionsdeklaration, funktionsuttryck och arrowfunktion.
Jag valde funktionsdeklaration eftersom den kan anropas både före och efter att den är deklarerad, 
medan funktionsuttryck och arrowfunktion bara kan anropas efter att de har skapats.
Funktionsdeklaration skapas med ordet function, funktionsuttryck sparas i en variabel och en arrowfunktion är kortfattat sätt att skapa en funkrion.
*/

//anropa funktionen och skriva ut i console 
console.log(greet('Mikaela')); 

//skriv ut globala variabel name 
console.log(name);

//byt värde på globala variabel och skriv ut
name = 'Sara'; 
console.log(name); 

/*
Reflektion:
Parameter: platsnamn som finns i funktionsdeklarationen.
Variabel: namn som lagrar ett värde i koden.
Argument: det faktiska värdet som man skickar in till funktionen när man anropar den.

I koden finns en global variabel som heter name (let name = 'Bissan';) och en parameter som också heter name (function greet(name){}).
Inuti funktionen är det parametern som används, inte den globala variabeln, även om de har samma namn. Utanför funktionen används den globala variabeln.
Om jag ändrar den globala variabeln påverkar det bara utskrifterna utanför funktionen, inte vad som händer inuti funktionen.
*/