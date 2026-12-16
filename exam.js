const questions = [

{
question: "ما هو الهدف الرئيسي من مشروع SPMICS؟",
answers: [
"مراقبة وتنظيف الألواح الشمسية بذكاء",
"تشغيل الألعاب الإلكترونية",
"تصميم الهواتف الذكية",
"مراقبة حركة المرور"
]
},

{
question: "ما العامل الذي يؤثر بشكل كبير على كفاءة الألواح الشمسية في المناطق الصحراوية؟",
answers: [
"الغبار وتراكم الأوساخ",
"سرعة الإنترنت",
"لون اللوح",
"عدد المستخدمين"
]
},

{
question: "كيف يستطيع النظام الذكي اكتشاف حالة اللوح؟",
answers: [
"باستخدام الحساسات وتحليل البيانات",
"عن طريق التخمين فقط",
"بإيقاف النظام دائمًا",
"لا يمكن معرفة الحالة"
]
},

{
question: "عند اكتشاف تراكم الغبار، ماذا يفعل النظام؟",
answers: [
"يفعل عملية التنظيف الذكي",
"يحذف البيانات",
"يغلق المحطة",
"يتجاهل المشكلة"
]
},

{
question: `
أوجد قيمة النهاية:

<div style="font-size:30px; margin:20px;">
lim x → ∞ (100 - 1/x) = ?
</div>
`,
answers: [
"99",
"50",
"100",
"∞"
]
}

];


let currentQuestion = 0;


const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("question");
const answersBox = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const progressText = document.getElementById("progressText");


function loadQuestion(){

let q = questions[currentQuestion];


questionNumber.innerHTML =
`Question ${currentQuestion + 1} of ${questions.length}`;


questionText.innerHTML = q.question;


answersBox.innerHTML = "";


let answers = [...q.answers]
.sort(()=>Math.random()-0.5);


answers.forEach(answer=>{


let button=document.createElement("button");

button.innerHTML=answer;

button.className="answer";


button.onclick=function(){

document.querySelectorAll(".answer")
.forEach(b=>b.style.background="#2563eb");


button.style.background="#16a34a";

};


answersBox.appendChild(button);


});


progressText.innerHTML =
`${(currentQuestion+1)*20}%`;

}



nextBtn.onclick=function(){

if(currentQuestion < questions.length-1){

currentQuestion++;

loadQuestion();

}else{

window.location.href="result.html";

}

};


loadQuestion();
