# Ex.06 Design of a Standard Calculator
## Date:

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
<html>
    <head>
        <title> Calculator </title>
        <script src="calculator.js"></script>
        <link href="calculator.css" rel="stylesheet">
    </head>
    <body>
        <h1> Sheno P(26004112) <h1>
        <div class="man">
            <input type="text" id="t5" disabled>
            <br></br>
            <button onclick="AC()">AC</button>
            <button onclick="AppendNumber('1')">1</button>
            <button onclick="AppendNumber('2')">2</button>
            <button onclick="AppendOperator('*')">X</button>
            <br></br>
            <button onclick="AppendNumber('3')">3</button>
            <button onclick="AppendNumber('4')">4</button>
            <button onclick="AppendNumber('5')">5</button>
            <button onclick="AppendOperator('/')">/</button>
            <br></br>
            <button onclick="AppendNumber('6')">6</button>
            <button onclick="AppendNumber('7')">7</button>
            <button onclick="AppendNumber('8')">8</button>
            <button onclick="AppendOperator('+')">+</button>
            <br></br>
            <button onclick="AppendNumber('9')">9</button>
            <button onclick="AppendNumber('0')">0</button>
            <button onclick="AppendOperator('-')">-</button>
            <button onclick="result()">=</button>
        </div>
    </body>
</html>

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

body{
    margin: 0;
    display: flex;
    justify-content: center;
    align-items: center;
}

.man {
    
    border: solid rgb(249, 87, 190);
    border-width: 10px;
    border-radius:250px;
    padding: 50px;
    width: 150px;
    font-size:10px;
    text-align: center;
    background-color: rgb(8, 8, 7);
    
     


}


```

## OUTPUT:
![alt text](<Screenshot (46).png>)
## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
 