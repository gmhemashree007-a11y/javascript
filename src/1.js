//alert("data loaded")
//confirm("are you a developer")
/*let name=prompt("enter your name")
let age=prompt("enter your age")
document.write("name is "+name+" age is "+age)*/

/*function demo()
{
    document.write("JavaScript"+"<br>")
}
function add(a,b)
{
    document.write(a+b+"<br>")
}
function sub(a,b)
{
    return a-b
}

demo()
add(4,5)
document.write(sub(6,3))*/

/*let a=function demo()
        {
            document.write("Hello js"+"<br>")
        }
let b=function demo()
        {
            document.write("Hi js")
        }
a()
b()*/

/*let a=function demo(name)
        {
            document.write("Hello "+name+"<br>")
        }
let b=function demo()
        {
            document.write("Hi js")
        }
//a("hema")                              // pass the arguments directly
let name=prompt("enter your name")       // pass
a(name)
b()*/

                                          /*----------Anonymous function-----------*/
/*let a=function(name)
        {
            document.write("Hello "+name+"<br>")
        }
let b=function demo()
        {
            document.write("Hi js")
        }
let name=prompt("enter your name")       // pass
a(name)
b()*/

                                         /*-------------function inside array-------------*/
/*let array=[1,"hema",45,{age:18},function demo(){document.write("hello")}]
console.log(array[4])*/

                                         /*-------------function inside object-------------*/
/*let person={
name:"hema",
age:18,
demo1:function demo()
{
document.write("haiii")
},
demo2:function add(a,b)
{
return a+b
}
}
//person.demo1()
//console.log(person.demo2(4,5))
console.log((person.demo1(),person.demo2(4,5)))*/


/*let a=20;                            //Global Scope
console.log(a)*/

/*let a=30;                            //Function Scope
function demo()
{
console.log(a)
}
demo()*/

//let a=22;                              //Inside and Outside the Function Scope
//var b="hema";
//const c=7.9;
/*function demo()
{
let a=22;
var b="hema";
const c=7.9;
console.log(a)
console.log(b)
console.log(c)
}
demo()*/

/*function demo()
{
if(true)
{
let a=20;
var b="shree";
const c=9.9;
console.log(a)
console.log(b)
console.log(c)
}
//console.log(a)
//console.log(b)
//console.log(c)
}
demo()*/


//let b=12
//let array=[23,41,5,55,2,28]
//document.write(array+"<br>")
/*array.push(33)                                //to insert the element at the last
document.write(array+"<br>")
array.unshift(100)                           // to insert the element at the beginning
document.write(array+"<br>")
array.pop()                                  //to delete the element at the last
document.write(array+"<br>")
array.shift()                                //to delete the element from the start
document.write(array+"<br>")
array.join()                                 //to convert the element from array to string
document.write(array+"<br>")*/
//document.write(array.join(" ")+"<br>")
//document.write(array.concat(b)+"<br>")          // to combine the both element
//document.write(array.slice(1,4)+"<br>")            // to segregate the part of an array based on index
//document.write(array.splice(1,4,80)+"<br>")
//array.splice(1,4,80,90)
//document.write(array)
//document.write(array.reverse()+"<br>")                //to reverse the array
//console.log(array.flat()+"<br>")                   //to convert one array to many array

//array.forEach(function(a)
//                {
//                    console.log(a)
//                }
//             )

//array.forEach((a)=>console.log(a))                  // arrow function instead of lambda

//let array1=array.filter(function(n)
//{
//return(n%2==0)
//}
//)
//document.write(array1)

//let array1=array.filter(n=>n%2==0)
//document.write(array1+"<br>")
//
//let array2=array1.map(n=>n*2)
//document.write(array2+"<br>")
//
//let result=array2.reduce((a,b)=>a+b,0)
//document.write(result+"<br>")

                                                     /*-----------Inbuilt methods in String----------*/
//let name="guru shree"
//let name1="chinni"
//document.write(name+"<br>")
//document.write(name.length+"<br>")
//document.write(name.toUpperCase()+"<br>")            //convert into upper case
//document.write(name.toLowerCase()+"<br>")            //convert into lower case
//document.write(name.charAt(5)+"<br>")                        //to fetch the particular element
//document.write(name.slice(1,6)+"<br>")                     //to fetch the part of an array
//document.write(name.substring(3,6)+"<br>")
//document.write(name.indexOf("shree")+"<br>")               //
//document.write(name.lastIndex("shree")+"<br>")
//document.write(name.concat(name1)+"<br>")
//document.write(name.split(",")+"<br>")                     //to convert from string to array
//document.write(name.trim()+"<br>")                         //to remove the both the sides
//document.write(name.trimStart()+"<br>")                    //to remove at beginning
//document.write(name.trimEnd()+"<br>")                    //to remove at last
//document.write(name.startsWith()+"<br>")
//document.write(name.endsWith()+"<br>")

//let name="guru shree"
////let name1="chinni"
//console.log(name)
//console.log(name.length)
//console.log(name.toUpperCase())
//console.log(name.toLowerCase())
//console.log(name.charAt(2))
//console.log(name.slice(1,3))
//console.log(name.substring(2,4))
//console.log(name.indexOf("guru"))
//console.log(name.concat)

let person={
name1:"hema",
age:18
}
let dog={
name:"jack",
color:'black'
}
//person.name="guru"
//delete person.age;
//console.log(person)
//console.log(Object.keys(person))
//console.log(Object.values(person))
//console.log(Object.entries(person))
////console.log(Object.freeze(person))
//Object.freeze(person)                   //once we freeze changes and deletes are not possible
//delete person.age;
//console.log(person)
//Object.seal(person)                       // here modification is possible but delete is not possible
//person.name="chinni"
//delete person.name;
//console.log(person)
let animal=Object.assign({},dog,person)
console.log(animal)
console.log(Object.is(person,dog))         //it compares both values






