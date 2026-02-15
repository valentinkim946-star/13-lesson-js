// let arr=['Baxtiyor','Shohjohon','Sarvar']
// let arr2=['Adiz','Ziyo','Ali','Aziz']
// function checkName(name){
//     if(name.length > 3){
//         arr2.push(name)
//     }else if(name.length > 5){
//         arr.push(name)
//     }
//     console.log(arr.length,arr2.length)
// }
// checkName('alan')

let arr=['11','22','33']
function checkNum(num){
    if(num< 0 ){
        arr.unshift(num)
    }else if(num> 0){
        arr.push(num)
    }
    console.log(arr.length)
}
checkNum(2) 