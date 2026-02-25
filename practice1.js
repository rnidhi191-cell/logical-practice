// / ### 🔹 String Interview Questions (with expected output)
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

//  ✅ Array Logical Questions (with Output)

// 1. **Reverse an Array**
//    👉 Input: `[1,2,3,4,5]`
// let arr=[1,2,3,4,5];
// let rev=[];
// for(let i=arr.length-1;i>=0;i--){
// rev.push(arr[i])
// }console.log(rev)
// console.log("largest num of arr:",rev[0],"smallest num of arr:",rev[4])

//  2. **Find Largest and Smallest Number**
//  3. **Remove Duplicates from Array**
//    👉 Input: `[1,2,2,3,4,4,5]`
// let arr=[1,2,3,3,4,4,5];
// let unique=[];
// let count={};
// for(let val of arr){
//     count[val]=(count[val]||0)+1
//     if(count[val]===1){
//         unique.push(val)
//     }
// }console.log(unique);
// console.log(count)

// / 4. **Find Missing Number in Sequence**
//    👉 Input: `[1,2,3,5]`
//    👉 Output: `4`
// let arr=[1,2,3,5];
// let n=arr.length+1;
// let avglength=n*(n+1)/2
// console.log(avglength)
// let sum=0;
// for(let val of arr){
// sum+=val;
// }console.log(sum)
// let miss=avglength-sum;
// console.log(miss)

// 5. **Find First Non-Repeating Element**
//    👉 Input: `[2,3,4,2,3,5]`
//    👉 Output: `4`

// let arr=[2,3,4,2,3,5];
// let count={};
// let unique=[];
// for(let val of arr){
//     count[val]=(count[val]||0)+1
// }
// for(let val of arr){
//     if(count[val]===1){
//         console.log("first non repeating",val);
//         break
//     }
// }

//  6. **Flatten Nested Array**
//    👉 Input: `[1, [2, [3,4]], 5]`
//    👉 Output: `[1,2,3,4,5]`
// let arr=[1,[2,[3,4]],5];

// function flatarray(arr){
//    let result=[];
//     for(let val of arr){
//     if(Array.isArray(val)){
// result.push(...flatarray(val))
//     }else{
//         result.push(val)
//     }
// }return result;
// }console.log(flatarray(arr))

//  7. **Find Second Largest Number**
//    👉 Input: `[10, 40, 30, 20]`
//    👉 Output: `30`
// let arr=[10,30,20,40];
// let val=arr.sort()
// console.log(val)
// let a=arr.length-2
// console.log(`second largest num is:${arr[a]}`)
    // 8. **Count Frequency of Elements**
//    👉 Input: `[1,2,2,3,3,3]`
// let arr=[1,2,2,3,4,4,5,3,2,2]
// let count={};
// for(let val of arr){
//     count[val]=(count[val]||0)+1
// }console.log(count)



// 10. **Check if Two Arrays are Equal (ignoring order)**
//     👉 Input: `[1,2,3]` and `[3,2,1]`
//     👉 Output: `true`
// 2 array ko cmare krne k liye join use krte h
// let arr1=[1,2,3]
// let arr2=[3,2,1]
// let new1=arr1.reverse()
// console.log(new1)
// if(new1.join()==arr2.join()){
//     console.log("true")
// }else{
//     console.log("false")
// }

// 11. **Find Intersection of Two Arrays**
//     👉 Input: `[1,2,3,4]` and `[3,4,5,6]`

// //     👉 Output: `[3,4]`
// let a1=[1,2,3,4]
// let a2=[3,4,5,6];
// let c=[...a1,...a2]
// console.log(c)
// let duplicate=[];
// let count={};
// for(let val of c){
//     count[val]=(count[val]||0)+1
//     if(count[val]!==1){
//         duplicate.push(val)
//     }
// }console.log(duplicate)
// // shorter nd clean way
// let Intersections=a1.filter(val=>a2.includes(val))
// console.log(Intersections)

// 12. **Find Union of Two Arrays**
//     👉 Input: `[1,2,3]` and `[3,4,5]`
//     👉 Output: `[1,2,3,4,5]`

// let a1=[1,2,3]
// let a2=[3,4,5];
// let union=a1.concat(a2.filter(val=>!a1.includes(val)))
// console.log(union)

// 15. **Check if Array is Palindrome**
//     👉 Input: `[1,2,3,2,1]`
//     👉 Output: `true`
// let arr=[1,2,3,2,1,4];
// let rev=[...arr].reverse();
// console.log(rev)

// if(arr.join()===rev.join()){
// console.log("it is ispalindrome")
// }else{
//     console.log("it is not ispalindrome")
// }
//  Arrays cannot be compared directly using ===
//  13. **Move All Zeros to End**
//     👉 Input: `[0,1,0,3,12]`
//     👉 Output: `[1,3,12,0,0]`
let arr=[0,1,2,0,3,0,4];
let match=0;
let result=[];
let newarr=[];
for(let val of arr){
    if(match===val){
        result.push(val)
    }else{
        newarr.push(val)
    }
}console.log([...newarr,...result])


//  9. **Rotate Array by k Steps**sajnnnaa////////./
//    👉 Input: `[1,2,3,4,5], k=2`
//    👉 Output: `[4,5,1,2,3]`
// let arr=[1,2,3,4,5];
// let k=4;
// let k1=arr.slice(-k);
// console.log(k1)
// let k2=arr.splice(0,arr.length-k)
// console.log(k2)
// console.log([...k1,...k2])
