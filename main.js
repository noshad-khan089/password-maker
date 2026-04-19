
alert("welcome to password generator");
var name=prompt("enter your name");
var small="abcdefghijklmnopqrstuvwxyz";
var capital="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var number="0123456789"
var symbol="!@#$%&";
var length= (Number (prompt("password value should be(6 to 15)")));
if(length < 6 || length > 15){
    alert("password is incorrect! set default 10");
    length=10;  
}
var all=small+capital+number+symbol;

var password ="";
for(var i=0; i < length; i++){
    var random = Math.floor(Math.random()* all.length);
    var ch = all.charAt(random);
    password = password+ch;

}
alert("hello " + name + "\n its your password: \n"  + password);

