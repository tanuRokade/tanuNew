import { LightningElement } from 'lwc';

export default class AllDatatypesRevision extends LightningElement {

connectedCallback() {
    //Js variable

//1. let , var , const
//1.1 let (let can not be reDeclared and it is block- scope function)
/* let a; //declaired  variable;
 a = 10; // assigning value to the variable
 a = 'hello world'; //reassigning value to the variable

 console.log('let a value of : '+a);

 if(a = 10){ // = is assigning value only
    let a = 10;
 }
 console.log('let "a" is a block - scope variable: '+a);



 //1.2 var (var can be reDeclared , fucntion - scope or global - scope)
 var b; //declaired  variable;
 b = 'hello world'; //datatype is string assigning to the variable
 b = true; //datatype is boolean assigning to the variable
 b = false; 
 b = '9';
 console.log('var b value of : '+b);

 if(b == 9){// == is use for comparing value only
    var c = 9;
 }
console.log('var "c" is a Global - scope variable: '+c);

//1.3 const (const is a block - scope , and we can not change the value , we can not reassign the value)
 const ab = 6;
 console.log('const "ab" value of : '+ab);
 if(ab == 6){
    const ab = 6;
 }
 console.log('const "ab" is a block - scope variable: '+ab);


//data types
//2. string, number,boolean , null , undefined, object , array
//2.1 string (string is a text value)
let str = 'hello world';
console.log('string value of str : '+str);

//2.2 number (number is a number value)
let num = 10;
console.log('number value of num : '+num);

//2.3 boolean (boolean is a true or false value)
let bln = true;
console.log('boolean valu of bln  : '+bln);

//2.4 null (in null we get some unexpected value like: null , undefined , NaN ,etc.)
let nll = null;
console.log('null value of nll : '+nll);

//2.5 undefined (we declared variable but not assigned value to the variable)
let udef;
console.log('undefined value of udef : '+udef);

//2.6 object (object is key value pair)
let obj = {name : ' Tanu' , phone : '1234567890' , city : 'Nagpur'};
console.log('object value of obj : '+obj); 

//2.7 array (array is a collection of values or elemets with some order) 
let arr = [10,20,30,40,50]; //this is array of numbers (this is list of numbers)
console.log('array value of arr : '+arr);

//3.adding the value in the array
//3.1 push() (adding the value in the array)
arr.push(60); //always add the value in the array at the last index
console.log('array value of "arr" after adding 60 : '+arr);

//3.2 index[] (getting the value of the array at particular index)
//index value start from 0
console.log('array value of "arr" at index 0 : '+arr[0]);

//3.2 .indexOf(value) (getting the index position of the value in array)
 console.log('array value of "arr" at indexOf value "50 " : '+ arr.indexOf(50)); 

 //4. traverse inside the array or list using loops
 //4.1 forEach() (traverse inside the array or list using forEach loop)
 arr.forEach(element =>{
 console.log('array value of "arr.forEach" value of element : '+element);
 });

 //4.2 for() loop ((traverse inside the array or list using for loop))
 for(let i=0 ; i < arr.length ; i++){
   console.log('array value of "for" loop :'+arr[i]);
 }  

 //5. object 
 let objVal = {name : 'Tanu', phone : [1234567890, 987654321] , 9 : true}
  console.log('print all the keys and values of object "objVal" : '+objVal);

  //5.1 fetching all data of the object
  console.log('print all data of object using "," objVal : ' , objVal);
  console.log('print all data of object using "stringify" objVal : ' + JSON.stringify(objVal));

  //5.2 fetching the object key inside the arrray values
  console.log('print all the keys of object "objVal" : '+objVal.phone[1]);

  //5.3 fetching the specific keys
  console.log('print the "name" of objct objVal : '+objVal.name);
  console.log('print the "9" of object objVal : '+objVal[9]); */

  /* imp Notes:
  //6 methodName()
 //6.1  without  parameter method.
  addMethod(){ 
   //logic
  }
 
  //6.2  with parameter method
  addParameter(a , b){ 
   //logic
  }

  //6.3 retun the value to the method
  addReturn(){
   return a + b ;
  }
   //datatype
   //1 number = is 0 all rest of value is true
   //2 string = '' this empty string is false all rest of passing the value in string 
   // '  even if the specae , 'sdf' '  that value is true
   //3. boolean = true or false
   //4. null =  is false ,null  is unexpected value
   //5. undefined = is false , undefined is define as a undefined
   //6. object = {} this is object is true all rest of value is false
   //7. array = [] this is array is true all rest of value is false
   //8. if(value){} = is true, all rest of value is false
     let abc;
  if(abc){
      //logic
  }else{
     //logic
  } */
}






}