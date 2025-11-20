function reverseAndDisplay(){
    let num=parseInt(N.value);
    if(isNaN(num)){
        result.classList.add("error");
         R.innerHTML = "ERROR";
         errmsg.style.display= "block";
          
    
    }
     else{
        result.classList.remove("error");
        errmsg.style.display= "none";
         let res=reverseDigits(num);
   R.innerHTML =res;

     }
   
}
function reverseDigits(num){
    let negSign=1;
    if(num < 0)
        negSign= -1;
    num=Math.abs(num);
    let reverse =0;
    while(num !=0){
        let digit=num % 10;
        reverse = (reverse*10) + digit;
        num = Math.floor(num /10);

    }
    return reverse*negSign;
    

    

}