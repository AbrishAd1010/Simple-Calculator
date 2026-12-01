let firstNumber="";
let secondNumber="";
let operator;
let waitingForSecondNumber=false;
$(".num").click(function(){ 
    if(!waitingForSecondNumber){
        firstNumber+=$(this).text();
     $(".display").text(firstNumber);
    }   
     if(waitingForSecondNumber){
        secondNumber+=$(this).text();
        $(".display").text(secondNumber);
           } 
});
$(".backspace").click(function(){
   if(!waitingForSecondNumber){
      firstNumber=firstNumber.slice(0,-1);
      $(".display").text(firstNumber);
   }
   else if(waitingForSecondNumber){
      secondNumber=secondNumber.slice(0,-1);
      $(".display").text(secondNumber);
   }
})
 $(".operator").click(function(){
   operator=$(this).text();
 waitingForSecondNumber=true;
 })
  $(".decimal").click(function(){
   if(!waitingForSecondNumber && !firstNumber.includes(".")){
      firstNumber+=".";
         $(".display").text(firstNumber); 
   }
   if(waitingForSecondNumber && !secondNumber.includes(".")){
      secondNumber+=".";
      $(".display").text(secondNumber);
   }
 })
 $(".clear-all").click(function(){
    firstNumber="";
    secondNumber="";
    operator=null;
    waitingForSecondNumber=false;
    $(".display").text("0");
 })
 $(".pos-neg").click(function(){
    firstNumber=Number(firstNumber);
   if(!waitingForSecondNumber){
      firstNumber=Number(firstNumber)*(-1);
      $(".display").text(firstNumber);
      console.log(firstNumber);
   }
 })
 function reset(){
    firstNumber=result;
     secondNumber="";
     operator=null;
     result=null;
 }
 let result;
 $(".equal").click(function(){
 switch(operator){
    case "+": 
     result=Number(firstNumber) + Number(secondNumber);
     $(".display").text(result);
     reset(result);
     break;
     case "-":  
     result=(Number(firstNumber) - Number(secondNumber));
     $(".display").text(result);
     reset(result);
     break;
    case "*":
     result=Number(firstNumber) * Number(secondNumber);
     $(".display").text(result);
     reset(result);
     break;
    case "/":
      if(secondNumber==0){
         $(".display").text("can't divide by zero");
         reset();
         break;
            }
    else {
           result=(Number(firstNumber))/(Number(secondNumber));
         $(".display").text(result);
     reset(result);S
     break;
   }
     case "%":
      result=Number(firstNumber)/100;
      $(".display").text(result+"%");
      reset(result);
      break;
  default:
        break;
 }
 })