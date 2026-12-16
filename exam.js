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
            "سرعة الإنترنت",
            "الغبار وتراكم الأوساخ",
            "لون اللوح",
            "عدد المستخدمين"
        ]
    },

    {
        question: "كيف يستطيع النظام الذكي اكتشاف حالة اللوح؟",
        answers: [
            "عن طريق التخمين فقط",
            "باستخدام الحساسات وتحليل البيانات",
            "بإيقاف النظام دائمًا",
            "لا يمكن معرفة الحالة"
        ]
    },

    {
        question: "عند اكتشاف تراكم الغبار، ماذا يفعل النظام؟",
        answers: [
            "يحذف البيانات",
            "يفعل عملية التنظيف الذكي",
            "يغلق المحطة نهائيًا",
            "يتجاهل المشكلة"
        ]
    },

    {
        question: "أوجد قيمة النهاية التالية:",
        math: true,
        answers: [
            "∞",
            "100",
            "99",
            "50"
        ]
    }

];


let currentQuestion = 0;


const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("question");
const answersBox = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const progressText = document.getElementById("progressText");


function loadQuestion() {

    let q = questions[currentQuestion];


    questionNumber.innerHTML =
        `Question ${currentQuestion + 1} of ${questions.length}`;


    if (q.math) {

        questionText.innerHTML = `
        \\[
        \\lim_{x\\to\\infty}
        \\left(100-\\frac{1}{x}\\right)=?
        \\]
        `;

        if (window.MathJax) {
            MathJax.typeset();
        }

    } else {

        questionText.innerHTML = q.question;

    }


    answersBox.innerHTML = "";


    let shuffledAnswers = [...q.answers]
        .sort(() => Math.random() - 0.5);


    shuffledAnswers.forEach(answer => {


        let button = document.createElement("button");

        button.innerHTML = answer;

        button.className = "answer";


        button.onclick = function () {

            document.querySelectorAll(".answer")
                .forEach(btn => {
                    btn.style.background = "#2563eb";
                });


            button.style.background = "#16a34a";

        };


        answersBox.appendChild(button);


    });


    progressText.innerHTML =
        `${(currentQuestion + 1) * 20}%`;

}



nextBtn.onclick = function () {


    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        loadQuestion();

    } 
    
    else {

        window.location.href = "result.html";

    }

};



loadQuestion();
