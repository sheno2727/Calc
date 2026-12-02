function AppendNumber(x) {
    document.getElementById('t5').value+=x;
    
}
function AppendOperator(y){
    document.getElementById('t5').value+=y;
}
function AC(){
    document.getElementById('t5').value=" ";
}
function result(){
    var expr=document.getElementById('t5').value;
    document.getElementById('t5').value=eval(expr);
}