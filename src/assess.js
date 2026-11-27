/*let a=true;
let b=false;
document.write((a&&b)+"<br>")
document.write((a||b)+"<br>")
document.write((!(a||b)))*/

/*let a=prompt("enter the a value")
let b=prompt("enter the a value")
let c=prompt("enter the a value")
if(a>b)
{
if(a>c)
{
document.write("a is greater")
}
else
{
document.write("c is greater")
}
}
else if(b>c)
{
document.write("b is greater")
}
else
{
document.write("c is greater")
}*/

/*let a=prompt("enter the a value")
//let a=Number(prompt("enter the a value"))
switch(a)
{
//case "1":
case 1:
document.write("one")
break;
//case "2":
case 2:
document.write("two")
break;
//case "3":
case 3:
document.write("three")
break;
//case "4":
case 4:
document.write("four")
break;
default:
document.write("invalid number")
}*/

/*let a=prompt("enter a value")
let fact=1;
for(let i=1;i<=a;i++)
{
fact=fact*i;
}
document.write(fact)*/

/*let n=prompt("enter the value");
let reverse=0;
while(n>0)
{
let num=n%10;
reverse=reverse*10+num;
n=Math.floor(n/10);
}
document.write(reverse)*/

/*let n=prompt("enter the number")
let a=0;
let b=1;
let i=1;
while(i<=n)
{
document.write(a+"<br>")
let c=a+b;
a=b;
b=c;
i++;
}*/

/*let n=prompt("enter the value")
let a=n;
let reverse=0;
while(n>0)
{
let num=n%10;
reverse=reverse*10+num;
n=Math.floor(n/10);
}
if(reverse==a)
{
document.write("pallendrom")
}else
{
document.write("not pallendrom")
}*/

let n=prompt("enter the value")
let o=n;
let a=0;
while(n>0)
{
let num=n%10;
a=a+(num*num*num);
n=Math.floor(n/10);
}
if(a==o)
{
document.write("armstrong")
}else
{
document.write("not armstrong")
}

