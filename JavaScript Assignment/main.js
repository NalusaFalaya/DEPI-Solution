let question = prompt("Choose question number you'd like to view: ")

if(question == 1){
    let num = prompt("Enter a number: ")
    if(num % 2 == 0){
        console.log("Even");
    } else {
        console.log("Odd");
    }
}
else if (question == 2){
    let num = prompt("Enter a number: ")
    for(i = 1; i <= num; i++){
        if(i % 5 == 0 && i % 3 == 0){
            console.log("FizzBuzz\n");
        } else if(i % 3 == 0){
            console.log("Fizz\n");
        } else if(i % 5 == 0){
            console.log("Buzz\n");
        } else {
            console.log(i);
        }
    }
}
else if (question == 3){
    let word = prompt("Enter a word: ");
    let newWord = "";
    for(i = 0; i < word.length; i++){
        newWord += word[word.length - i - 1];
    }
    console.log(newWord);
}
else if (question == 4){
    let num = prompt("Enter a radius: ");
    const pi = 3.14
    let circumference = 2 * pi * num;
    let area = pi * num * num;
    
    console.log(`Circumference: ${circumference}\nArea: ${area}`);
}
else if (question == 5){
    let num1 = prompt("Enter a number: ")
    let num2 = prompt("Enter a second number: ")

    if(num1 == 50 || num2 == 50 || (+num1 + +num2) == 50){
        console.log("True");
    }
}
else if (question == 6){
    let num1 = prompt("Enter a number: ")
    let num2 = prompt("Enter a second number: ")

    if((num1 * num2) < 0){
        console.log("One is negative, the other is positive")
    }
}
else if (question == 7){
    let num = prompt("Enter a number")

    if(num % 5 == 0 && num % 8 == 0){
        console.log("Number is a multiple of 5 and 8");
    } else if (num % 5 == 0){
        console.log("Number is a multiple of 5 only");
    } else if (num % 8 == 0){
        console.log("Number is a multiple of 8 only");
    } else {
        console.log("Number is not a multiple of neither 5 or 8");
    }
} else if (question == 8){
    let num1 = prompt("Enter a number")
    let num2 = prompt("Enter a second number")
    let num3 = prompt("Enter a third number")

    if(num1 > num2){
        if(num1 > num3){
            console.log(`${num1} is largest`);
        } else {
            console.log(`${num3} is largest`);
        }
    } else {
        if(num2 > num3){
            console.log(`${num2} is largest`);
        } else {
            console.log(`${num3} is largest`);
        }
    }
} else if (question == 9){
    let sum = 0

    for(i = 1; i < 10; i++){
        sum += i; 
    }

    console.log(sum);
} else if (question == 10){
    let num = prompt("Enter a number: ")
    let row = ""

    for(i = 1; i < num; i++){
        for(j = 0; j < i; j++){
            row += "*";
        }
            console.log(row)
            row = "";
    }
} else if (question == 11){
    let num = prompt("Enter a number: ")

    if(num > 0){
        console.log("Positive");
    } else {
        console.log("Negative");
    }
} else if (question == 12){
    let arr = [1, 1, 2, 3, 4, 5, 6, 7, 8, 9]

    for(i = 0; i < arr.length;i++){
        console.log(arr[i]);
    }
} else if (question == 13){
    let num1 = prompt("Enter a number: ")
    let num2 = prompt("Enter a second number: ")
    let sum = +num1 + +num2
    
    console.log(sum);
} else if (question == 14){
    let num = prompt("Enter a number: ")
    let result = 1
    
    if(result != 0){
        for(i = 1; i <= num; i++){
            result *= i;
        }
    }
    console.log(result);
} else if (question == 15){
    let num1 = prompt("Enter a number: ")
    let num2 = prompt("Enter a second number: ")
    let operation = prompt("Enter an operation (+, -, *, /): ")

    if(operation == "+"){
        console.log(+num1 + +num2);
    } else if (operation == "-"){
        console.log(num1 - num2);
    } else if (operation == "*"){
        console.log(num1 * num2);
    } else if (operation == "/"){
        console.log(num1 / num2);
    } else {
        console.log("Not a valid operation");
    }
} else {
    console.log("Not a valid question number, choose between 1 to 15");
}