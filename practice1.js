//  q-1write a program to find longest word in sentence
// let sentence="i am nidhi from udaipur rajsthan hello from my side";
// let longest="";
// let s=sentence.split(" ")
// console.log(s)
// for(let val of s){
//     if(val.length>longest.length){
//         longest=val
//     }
// }console.log(longest)

// q-2 check number armstrong
// let temp=0;
// function checkarmstrong(number,power){
//     if(number>0){
//     let num=Math.floor(number/10);
//     let rem=number%10;
//     temp=temp+rem**power
//     checkarmstrong(num,power)
// }return temp;
// }
// let number=153;
// let power=number.toString().length;
// let a=checkarmstrong(number,power)
// console.log(a)
// if(a==number){
//     console.log("it is armstrong")
// }else{
//     console.log("it is not")
// }

// q-3 **Check palindrome**
//    Input: `"madam"`
// let word="madamv";
// let s=word.split(" ").reverse()
// console.log(s)
// if(word===s){
//     console.log("it is palindrome")
// }else{
//     console.log("it is not")
// }

// q-4 Count vowels and consonants**
//    let str="interview";
//    let vowelcount="";
//    let consonantcount="";
//    let vowel=[];
//    let consonant=[];
//    for(let val of str){
//     if("aeiou".includes(val)){
//         vowel.push(val)
//         vowelcount++;
//     }else{
//         consonant.push(val)
//         consonantcount++;
//     }
//    }console.log(`count of vowel:${vowelcount},count of consonants:${consonantcount}`)
//    console.log(`vowel in str:${vowel},consonants in str:${consonant}`)

//    q-5 Find first non-repeated character**
//    let str= "swiss";
//    let unique=[];
//    let count={};
//    //first loop check frequency 
//    for(let val of str){
//     count[val]=(count[val]||0)+1
//     //second check first non repeating
//    }for(let val of str){
//     if(count[val]===1){
//         console.log("first non repeating character",val)
//         break;
//     }
//    }
// q-6**Check if two strings are anagrams
// [**/ What is Anagram?
// Two strings are anagrams if:
// They contain same characters
// Same frequency
// Order does not matter]
//    Input: `"listen", "silent"`
// function checkanagram(word1,word2){

// if( word1.split("").sort().join("")==word2.split("").sort().join("")){
//     console.log("it is anagram")
// }
// else{
//     console.log("it is not")
// }
// }
// let word1="listen";
// let word2="silent";
// (checkanagram(word1,word2))

// q-7**Remove duplicate characters**
//    let str= "programming";
//    let unique=[];
//    let count={};
//    for(let val of str){
//     count[val]=(count[val]||0)+1
//     if(count[val]===1){
//         unique.push(val)
//     }
//    }console.log(unique)


// q-8 q- fibonic series 0,1,1,2,3,5,8
// function fabonic(n){
//     if(n<=1) return n;
//     return fabonic(n-1)+fabonic(n-2);
// }let n=10;
// for(let i=0;i<n;i++){
//     console.log(fabonic(i))
// }

// q-9  **Move All Zeros to End**
//     👉 Input: `[0,1,0,3,12]`
//     👉 Output: `[1,3,12,0,0]`
// let arr=[0,1,2,0,3,0,2,7];
// let match=0;
// let result=[];
// let newarr=[];
// for(let val of arr){
//     if(match===val){
//         result.push(val)
//     }else{
//        newarr.push(val) 
//     }
// }console.log([...newarr,...result])

// q-10. **Find Pair with Given Sum**
//     👉 Input: `[2,7,11,15], target=9`;
// //     👉 Output: `[2,7]`
// let arr=[2,7,11,14];
// for(let i=0;i<arr.length;i++){
//     for(let j=i+1;j<arr.length;j++){
//         if(arr[i]+arr[j]==16){
//             console.log("addition of two number is 16",i,j)
//             break;
//         }
//     }
// }console.log(arr)