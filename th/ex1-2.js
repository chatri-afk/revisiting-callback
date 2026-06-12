/* 
- เรากำลังสร้างเกมอยู่ ตัวละครในเกมของเราสามารถที่จะทำ Action ดังต่อไปนี้
    1. โจมตีผู้เล่นอื่น
    2. วิ่งหนีผู้เล่นอื่น
- ให้เขียน function ที่ทำงานตามที่โจทย์กำหนด
*/

let damage = 30;
// Start Coding Here

/*
จากข้อมูล consolelog() จะเห็นว่า มี
- 2 callback คือ attack, runaway
- 1 higher order คือ playerAction
*/

function attack () {
    return `💥 โจมตีสำเร็จ! สร้างความเสียหาย ${damage} แต้ม`;
}

function runAway () {
    return `😨 หนีสำเร็จ! รอดตายหวุดหวิด!`
}

function playerAction (callback) {
    return callback();
}


// clean code
// const attack = () => `💥 โจมตีสำเร็จ! สร้างความเสียหาย ${damage} แต้ม`
// const runAway = () => `😨 หนีสำเร็จ! รอดตายหวุดหวิด!`
// const playerAction = (callback) => callback()


// เมื่อ function นี้ทำงานจะเห็นผลลัพธ์ดังนี้
console.log(playerAction(attack));  // 💥 โจมตีสำเร็จ! สร้างความเสียหาย 30 แต้ม
console.log(playerAction(runAway)); // 😨 หนีสำเร็จ! รอดตายหวุดหวิด!