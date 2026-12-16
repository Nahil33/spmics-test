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
        question: "كيف يمكن للنظام الذكي اكتشاف حالة اللوح؟",
        answers: [
            "باستخدام الحساسات وتحليل البيانات",
            "عن طريق التخمين فقط",
            "بإيقاف النظام دائمًا",
            "لا يمكن معرفة الحالة"
        ]
    },

    {
        question: "عند اكتشاف تراكم الغبار، ماذا يمكن أن يفعل النظام؟",
        answers: [
            "تفعيل عملية التنظيف الذكي",
            "حذف البيانات",
            "إطفاء المحطة نهائيًا",
            "تجاهل المشكلة"
        ]
    },

    {
        question: `أوجد قيمة النهاية التالية:<span class="eq" dir="ltr"><span class="lim">lim<small>x → ∞</small></span><span>( 100 −</span><span class="frac"><span>1</span><span>x</span></span><span>)</span></span>`,
        answers: [
            "99",
            "100",
            "∞",
            "غير معرفة"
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
    nextBtn.disabled = true;   // لا انتقال بدون إجابة
    nextBtn.textContent = currentQuestion === questions.length - 1 ? "Finish" : "Next";


    q.answers.forEach(answer => {

        let button = document.createElement("button");

        button.innerHTML = answer;

        button.className = "answer";

        button.onclick = function(){

            document.querySelectorAll(".answer")
            .forEach(btn => btn.classList.remove("selected"));

            button.classList.add("selected");
            nextBtn.disabled = false;

        };


        answersBox.appendChild(button);

    });


    progressText.innerHTML =
    `${Math.round((currentQuestion + 1) / questions.length * 100)}%`;

}


nextBtn.onclick = function(){

    if(currentQuestion < questions.length-1){

        currentQuestion++;

        loadQuestion();

    }

    else{

        window.location.href="result.html";

    }

};


loadQuestion();

// مؤقت 5 دقائق
const timerText = document.getElementById("timer");
const endTime = Date.now() + 5 * 60 * 1000;

const countdown = setInterval(() => {
    const left = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
    const m = String(Math.floor(left / 60)).padStart(2, "0");
    const sec = String(left % 60).padStart(2, "0");
    timerText.textContent = `${m}:${sec}`;

    if (left === 0) {
        clearInterval(countdown);
        window.location.href = "result.html";
    }
}, 250);
