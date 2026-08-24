/* ==========================================
   LEARNHUB - QUIZ JAVASCRIPT
   20 QUESTION QUIZ SYSTEM
   ========================================== */


/* ==========================================
   1. GET COURSE ID
   ========================================== */

const quizParams =
    new URLSearchParams(window.location.search);

const quizCourseId =
    Number(quizParams.get("course")) || 1;


/* ==========================================
   2. QUIZ QUESTIONS
   ========================================== */

const quizQuestions = {

    1: [
        {
            question: "What does HTML stand for?",
            options: [
                "Hyper Text Markup Language",
                "High Text Machine Language",
                "Hyperlink Text Management Language",
                "Home Tool Markup Language"
            ],
            answer: 0
        },

        {
            question: "Which language is mainly used to style web pages?",
            options: [
                "HTML",
                "CSS",
                "Python",
                "SQL"
            ],
            answer: 1
        },

        {
            question: "Which language is commonly used to add interactivity to websites?",
            options: [
                "JavaScript",
                "HTML",
                "CSS",
                "XML"
            ],
            answer: 0
        },

        {
            question: "Which HTML tag is used to create a hyperlink?",
            options: [
                "<link>",
                "<a>",
                "<href>",
                "<url>"
            ],
            answer: 1
        },

        {
            question: "Which CSS property changes text color?",
            options: [
                "font-style",
                "background",
                "color",
                "text-color"
            ],
            answer: 2
        },

        {
            question: "What does CSS stand for?",
            options: [
                "Creative Style System",
                "Cascading Style Sheets",
                "Computer Style Sheets",
                "Colorful Style Sheets"
            ],
            answer: 1
        },

        {
            question: "Which symbol is used for an ID selector in CSS?",
            options: [
                ".",
                "#",
                "*",
                "@"
            ],
            answer: 1
        },

        {
            question: "Which symbol is used for a class selector in CSS?",
            options: [
                "#",
                ".",
                "@",
                "$"
            ],
            answer: 1
        },

        {
            question: "Which keyword declares a JavaScript variable that cannot be reassigned?",
            options: [
                "var",
                "let",
                "const",
                "static"
            ],
            answer: 2
        },

        {
            question: "Which method displays a message in the browser console?",
            options: [
                "console.log()",
                "print()",
                "display()",
                "message()"
            ],
            answer: 0
        },

        {
            question: "Which HTML element is used for the largest heading?",
            options: [
                "<heading>",
                "<h6>",
                "<head>",
                "<h1>"
            ],
            answer: 3
        },

        {
            question: "Which HTML tag is used to display an image?",
            options: [
                "<image>",
                "<img>",
                "<picture>",
                "<src>"
            ],
            answer: 1
        },

        {
            question: "Which CSS property controls the size of text?",
            options: [
                "text-size",
                "font-size",
                "size",
                "font-style"
            ],
            answer: 1
        },

        {
            question: "What does DOM stand for?",
            options: [
                "Document Object Model",
                "Data Object Management",
                "Document Oriented Method",
                "Digital Object Model"
            ],
            answer: 0
        },

        {
            question: "Which JavaScript method can select an element by its ID?",
            options: [
                "getElementById()",
                "selectById()",
                "findId()",
                "getId()"
            ],
            answer: 0
        },

        {
            question: "Which HTML tag creates an unordered list?",
            options: [
                "<ol>",
                "<list>",
                "<ul>",
                "<li>"
            ],
            answer: 2
        },

        {
            question: "Which CSS property creates space inside an element?",
            options: [
                "margin",
                "padding",
                "spacing",
                "border"
            ],
            answer: 1
        },

        {
            question: "Which CSS property creates space outside an element?",
            options: [
                "padding",
                "margin",
                "spacing",
                "outside"
            ],
            answer: 1
        },

        {
            question: "Which JavaScript keyword is used to create a function?",
            options: [
                "function",
                "method",
                "define",
                "func"
            ],
            answer: 0
        },

        {
            question: "What is Git mainly used for?",
            options: [
                "Editing images",
                "Version control",
                "Creating databases",
                "Writing CSS"
            ],
            answer: 1
        }
    ],


    /* ======================================
       UI/UX DESIGN
       ====================================== */

    2: [
        {
            question: "What does UI stand for?",
            options: [
                "User Interface",
                "Universal Internet",
                "User Information",
                "United Interface"
            ],
            answer: 0
        },

        {
            question: "What does UX stand for?",
            options: [
                "User Experience",
                "Universal Experience",
                "User Extension",
                "User Execution"
            ],
            answer: 0
        },

        {
            question: "What is wireframing?",
            options: [
                "Writing code",
                "Creating a basic layout",
                "Testing a server",
                "Designing a database"
            ],
            answer: 1
        },

        {
            question: "Which tool is commonly used for UI/UX design?",
            options: [
                "Figma",
                "Git",
                "Node.js",
                "MySQL"
            ],
            answer: 0
        },

        {
            question: "What is user research?",
            options: [
                "Studying users and their needs",
                "Writing JavaScript",
                "Creating databases",
                "Buying software"
            ],
            answer: 0
        },

        {
            question: "What is a prototype?",
            options: [
                "A finished server",
                "An early interactive version of a design",
                "A database",
                "A programming language"
            ],
            answer: 1
        },

        {
            question: "Which principle helps make a design easy to understand?",
            options: [
                "Clarity",
                "Complexity",
                "Confusion",
                "Randomness"
            ],
            answer: 0
        },

        {
            question: "What is typography?",
            options: [
                "The arrangement and style of text",
                "Image compression",
                "Database design",
                "Video editing"
            ],
            answer: 0
        },

        {
            question: "What is responsive design?",
            options: [
                "A design that works across different screen sizes",
                "A design only for computers",
                "A design without images",
                "A design that cannot change"
            ],
            answer: 0
        },

        {
            question: "What is a user persona?",
            options: [
                "A fictional representation of a target user",
                "A website password",
                "A database table",
                "A coding framework"
            ],
            answer: 0
        },

        {
            question: "What is usability?",
            options: [
                "How easy a product is to use",
                "How expensive a product is",
                "How large a website is",
                "How many colors it has"
            ],
            answer: 0
        },

        {
            question: "Which element is important for visual hierarchy?",
            options: [
                "Size",
                "Random placement",
                "Broken links",
                "Hidden text"
            ],
            answer: 0
        },

        {
            question: "What is accessibility in design?",
            options: [
                "Making products usable by people with different abilities",
                "Making websites expensive",
                "Using only dark colors",
                "Removing navigation"
            ],
            answer: 0
        },

        {
            question: "What is a design system?",
            options: [
                "A collection of reusable design components and guidelines",
                "A computer operating system",
                "A database",
                "A programming language"
            ],
            answer: 0
        },

        {
            question: "What is contrast used for?",
            options: [
                "Creating visual distinction",
                "Deleting content",
                "Reducing usability",
                "Removing typography"
            ],
            answer: 0
        },

        {
            question: "Why is consistency important in UI design?",
            options: [
                "It creates a predictable experience",
                "It makes the interface confusing",
                "It removes navigation",
                "It increases errors"
            ],
            answer: 0
        },

        {
            question: "What is user testing?",
            options: [
                "Observing users interact with a product",
                "Testing computer hardware",
                "Writing code",
                "Creating invoices"
            ],
            answer: 0
        },

        {
            question: "What is a CTA?",
            options: [
                "Call To Action",
                "Create Text Area",
                "Computer Task Application",
                "Color Testing Area"
            ],
            answer: 0
        },

        {
            question: "Which is an example of a CTA?",
            options: [
                "Buy Now",
                "Paragraph",
                "Logo",
                "Footer"
            ],
            answer: 0
        },

        {
            question: "What is the main goal of UX design?",
            options: [
                "Create a useful and enjoyable user experience",
                "Write as much code as possible",
                "Use as many colors as possible",
                "Make websites difficult to use"
            ],
            answer: 0
        }
    ],


    /* ======================================
       DIGITAL MARKETING
       ====================================== */

    3: [
        {
            question: "What is digital marketing?",
            options: [
                "Marketing through digital channels",
                "Selling only in physical stores",
                "Printing newspapers",
                "Manufacturing products"
            ],
            answer: 0
        },

        {
            question: "What does SEO stand for?",
            options: [
                "Search Engine Optimization",
                "Social Email Operation",
                "Search Entry Option",
                "System Engine Optimization"
            ],
            answer: 0
        },

        {
            question: "What is social media marketing?",
            options: [
                "Promoting products or services through social platforms",
                "Building computers",
                "Writing operating systems",
                "Repairing phones"
            ],
            answer: 0
        },

        {
            question: "What is content marketing?",
            options: [
                "Creating valuable content to attract an audience",
                "Deleting online content",
                "Selling computers",
                "Designing hardware"
            ],
            answer: 0
        },

        {
            question: "What is email marketing?",
            options: [
                "Promoting through email",
                "Marketing through radio only",
                "Selling email software",
                "Creating databases"
            ],
            answer: 0
        },

        {
            question: "What is a target audience?",
            options: [
                "The group of people a business wants to reach",
                "A company's employees only",
                "A website's code",
                "A marketing budget"
            ],
            answer: 0
        },

        {
            question: "What is a conversion?",
            options: [
                "When a user completes a desired action",
                "When a computer shuts down",
                "When a website changes color",
                "When an email is deleted"
            ],
            answer: 0
        },

        {
            question: "What does CTR stand for?",
            options: [
                "Click-Through Rate",
                "Customer Tracking Report",
                "Content Traffic Result",
                "Click Test Ratio"
            ],
            answer: 0
        },

        {
            question: "What is Google Analytics used for?",
            options: [
                "Analyzing website and user data",
                "Creating logos",
                "Editing videos",
                "Writing HTML"
            ],
            answer: 0
        },

        {
            question: "What is a landing page?",
            options: [
                "A page designed for a specific marketing goal",
                "A computer desktop",
                "A database",
                "An email inbox"
            ],
            answer: 0
        },

        {
            question: "What is a marketing funnel?",
            options: [
                "The stages a customer moves through before taking action",
                "A sales invoice",
                "A website menu",
                "A social media account"
            ],
            answer: 0
        },

        {
            question: "What is brand awareness?",
            options: [
                "How familiar people are with a brand",
                "How much a product weighs",
                "How fast a website loads",
                "How many employees a company has"
            ],
            answer: 0
        },

        {
            question: "What is PPC advertising?",
            options: [
                "Pay-Per-Click advertising",
                "Public Product Campaign",
                "Personal Promotion Code",
                "Page Performance Control"
            ],
            answer: 0
        },

        {
            question: "Which platform is commonly used for professional networking?",
            options: [
                "LinkedIn",
                "Calculator",
                "Notepad",
                "File Explorer"
            ],
            answer: 0
        },

        {
            question: "What is a hashtag used for?",
            options: [
                "Categorizing and discovering social media content",
                "Creating passwords",
                "Building databases",
                "Sending emails"
            ],
            answer: 0
        },

        {
            question: "What is engagement?",
            options: [
                "Interactions users have with content",
                "Website hosting",
                "Computer storage",
                "Product manufacturing"
            ],
            answer: 0
        },

        {
            question: "What is an organic search result?",
            options: [
                "A non-paid search result",
                "A paid advertisement",
                "An email",
                "A social media message"
            ],
            answer: 0
        },

        {
            question: "What is a call-to-action?",
            options: [
                "A prompt encouraging users to take an action",
                "A website error",
                "A database command",
                "A social media password"
            ],
            answer: 0
        },

        {
            question: "Why is audience research important?",
            options: [
                "It helps marketers understand their customers",
                "It removes customers",
                "It slows websites",
                "It deletes campaigns"
            ],
            answer: 0
        },

        {
            question: "What is a marketing campaign?",
            options: [
                "A planned set of marketing activities",
                "A programming language",
                "A computer virus",
                "A database table"
            ],
            answer: 0
        }
    ],


    /* ======================================
       PYTHON PROGRAMMING
       ====================================== */

    4: [
        {
            question: "What is Python?",
            options: [
                "A programming language",
                "A database",
                "An operating system",
                "A web browser"
            ],
            answer: 0
        },

        {
            question: "Which file extension is commonly used for Python files?",
            options: [
                ".html",
                ".css",
                ".py",
                ".js"
            ],
            answer: 2
        },

        {
            question: "Which function displays output in Python?",
            options: [
                "display()",
                "print()",
                "show()",
                "output()"
            ],
            answer: 1
        },

        {
            question: "Which keyword defines a function in Python?",
            options: [
                "function",
                "def",
                "func",
                "define"
            ],
            answer: 1
        },

        {
            question: "Which data type stores True or False?",
            options: [
                "String",
                "Boolean",
                "Integer",
                "List"
            ],
            answer: 1
        },

        {
            question: "Which symbol starts a comment in Python?",
            options: [
                "//",
                "/*",
                "#",
                "<!--"
            ],
            answer: 2
        },

        {
            question: "Which data type stores whole numbers?",
            options: [
                "Integer",
                "String",
                "Boolean",
                "Float"
            ],
            answer: 0
        },

        {
            question: "Which data type stores text?",
            options: [
                "String",
                "Integer",
                "Boolean",
                "Tuple"
            ],
            answer: 0
        },

        {
            question: "Which brackets are commonly used to create a Python list?",
            options: [
                "()",
                "{}",
                "[]",
                "<>"
            ],
            answer: 2
        },

        {
            question: "Which keyword is used to create a loop over a sequence?",
            options: [
                "for",
                "loop",
                "repeat",
                "iterate"
            ],
            answer: 0
        },

        {
            question: "Which keyword is used for a conditional statement?",
            options: [
                "if",
                "when",
                "check",
                "condition"
            ],
            answer: 0
        },

        {
            question: "Which operator checks equality?",
            options: [
                "=",
                "==",
                "!=",
                "=>"
            ],
            answer: 1
        },

        {
            question: "What is a list in Python?",
            options: [
                "A collection of items",
                "A function",
                "A loop",
                "A comment"
            ],
            answer: 0
        },

        {
            question: "Which keyword stops a loop immediately?",
            options: [
                "stop",
                "exit",
                "break",
                "end"
            ],
            answer: 2
        },

        {
            question: "Which keyword skips the current loop iteration?",
            options: [
                "skip",
                "continue",
                "next",
                "pass"
            ],
            answer: 1
        },

        {
            question: "What is a variable?",
            options: [
                "A named place for storing data",
                "A computer screen",
                "A programming language",
                "A web page"
            ],
            answer: 0
        },

        {
            question: "Which keyword imports a module?",
            options: [
                "include",
                "import",
                "require",
                "use"
            ],
            answer: 1
        },

        {
            question: "What is indentation used for in Python?",
            options: [
                "Defining blocks of code",
                "Changing colors",
                "Creating images",
                "Installing Python"
            ],
            answer: 0
        },

        {
            question: "What is a Python module?",
            options: [
                "A file containing reusable Python code",
                "A computer monitor",
                "A database",
                "A web server"
            ],
            answer: 0
        },

        {
            question: "What is the main benefit of learning Python?",
            options: [
                "It can be used for many types of programming",
                "It only creates images",
                "It only works on phones",
                "It cannot work with data"
            ],
            answer: 0
        }
    ]

};


/* ==========================================
   3. QUIZ STATE
   ========================================== */

let currentQuestion = 0;

let selectedAnswers = [];

let quizScore = 0;

let quizTimer = 30 * 60;

let timerInterval = null;


/* ==========================================
   4. GET CURRENT QUESTIONS
   ========================================== */

function getCurrentQuestions() {

    return (
        quizQuestions[quizCourseId] ||
        quizQuestions[1]
    );

}


/* ==========================================
   5. GET COURSE NAME
   ========================================== */

function getQuizCourseName() {

    if (
        typeof getCourseById === "function"
    ) {

        const course =
            getCourseById(
                quizCourseId
            );

        if (course) {

            return course.title;

        }

    }

    return "Course Quiz";

}


/* ==========================================
   6. INITIALIZE QUIZ
   ========================================== */

function initializeQuiz() {

    const questions =
        getCurrentQuestions();


    selectedAnswers =
        new Array(
            questions.length
        ).fill(null);


    currentQuestion = 0;

    quizScore = 0;

    renderQuiz();

    startTimer();

}


/* ==========================================
   7. RENDER QUIZ
   ========================================== */

function renderQuiz() {

    const questions =
        getCurrentQuestions();


    const question =
        questions[currentQuestion];


    const questionText =
        document.getElementById(
            "questionText"
        );


    const optionsContainer =
        document.getElementById(
            "optionsContainer"
        );


    const questionNumber =
        document.getElementById(
            "questionNumber"
        );


    const totalQuestions =
        document.getElementById(
            "totalQuestions"
        );


    const progressBar =
        document.getElementById(
            "quizProgress"
        );


    if (questionText) {

        questionText.textContent =
            question.question;

    }


    if (questionNumber) {

        questionNumber.textContent =
            currentQuestion + 1;

    }


    if (totalQuestions) {

        totalQuestions.textContent =
            questions.length;

    }


    if (progressBar) {

        progressBar.style.width =
            (
                (
                    currentQuestion + 1
                ) /
                questions.length
            ) *
            100 +
            "%";

    }


    if (!optionsContainer) {

        return;

    }


    optionsContainer.innerHTML = "";


    question.options.forEach(
        (option, index) => {


            const button =
                document.createElement(
                    "button"
                );


            button.type =
                "button";


            button.className =
                "quiz-option";


            if (
                selectedAnswers[
                    currentQuestion
                ] === index
            ) {

                button.classList.add(
                    "selected"
                );

            }


            button.innerHTML = `

                <span class="option-letter">

                    ${
                        String.fromCharCode(
                            65 + index
                        )
                    }

                </span>

                <span>
                    ${option}
                </span>

            `;


            button.onclick =
                function() {

                    selectAnswer(index);

                };


            optionsContainer.appendChild(
                button
            );

        }
    );


    updateQuizButtons();

}


/* ==========================================
   8. SELECT ANSWER
   ========================================== */

function selectAnswer(answerIndex) {

    selectedAnswers[
        currentQuestion
    ] = answerIndex;


    renderQuiz();

}


/* ==========================================
   9. NEXT QUESTION
   ========================================== */

function nextQuestion() {

    const questions =
        getCurrentQuestions();


    if (
        selectedAnswers[
            currentQuestion
        ] === null
    ) {

        alert(
            "Please select an answer before continuing."
        );

        return;

    }


    if (
        currentQuestion <
        questions.length - 1
    ) {

        currentQuestion++;

        renderQuiz();

    } else {

        submitQuiz();

    }

}


/* ==========================================
   10. PREVIOUS QUESTION
   ========================================== */

function previousQuestion() {

    if (
        currentQuestion > 0
    ) {

        currentQuestion--;

        renderQuiz();

    }

}


/* ==========================================
   11. UPDATE BUTTONS
   ========================================== */

function updateQuizButtons() {

    const questions =
        getCurrentQuestions();


    const previousButton =
        document.getElementById(
            "previousButton"
        );


    const nextButton =
        document.getElementById(
            "nextButton"
        );


    if (previousButton) {

        previousButton.disabled =
            currentQuestion === 0;

    }


    if (nextButton) {

        if (
            currentQuestion ===
            questions.length - 1
        ) {

            nextButton.textContent =
                "Submit Quiz";

        } else {

            nextButton.textContent =
                "Next";

        }

    }

}


/* ==========================================
   12. TIMER
   ========================================== */

function startTimer() {

    clearInterval(
        timerInterval
    );


    updateTimerDisplay();


    timerInterval =
        setInterval(
            function() {

                quizTimer--;


                updateTimerDisplay();


                if (
                    quizTimer <= 0
                ) {

                    clearInterval(
                        timerInterval
                    );


                    alert(
                        "Time is up! Your quiz will be submitted."
                    );


                    submitQuiz();

                }

            },
            1000
        );

}


/* ==========================================
   13. DISPLAY TIMER
   ========================================== */

function updateTimerDisplay() {

    const timer =
        document.getElementById(
            "quizTimer"
        );


    if (!timer) {

        return;

    }


    const minutes =
        Math.floor(
            quizTimer / 60
        );


    const seconds =
        quizTimer % 60;


    timer.textContent =
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");

}


/* ==========================================
   14. SUBMIT QUIZ
   ========================================== */

function submitQuiz() {

    clearInterval(
        timerInterval
    );


    const questions =
        getCurrentQuestions();


    let score = 0;


    questions.forEach(
        (question, index) => {

            if (
                selectedAnswers[index] ===
                question.answer
            ) {

                score++;

            }

        }
    );


    quizScore =
        score;


    const percentage =
        Math.round(
            (
                score /
                questions.length
            ) * 100
        );


    const passed =
        percentage >= 70;


    /* SAVE RESULT */

    if (
        typeof saveQuizResult ===
        "function"
    ) {

        saveQuizResult(
            quizCourseId,
            getQuizCourseName(),
            score,
            questions.length
        );

    }


    showQuizResult(
        score,
        questions.length,
        percentage,
        passed
    );

}


/* ==========================================
   15. SHOW RESULT
   ========================================== */

function showQuizResult(
    score,
    total,
    percentage,
    passed
) {

    const quizContainer =
        document.getElementById(
            "quizContainer"
        );


    const resultContainer =
        document.getElementById(
            "quizResult"
        );


    if (quizContainer) {

        quizContainer.style.display =
            "none";

    }


    if (!resultContainer) {

        return;

    }


    resultContainer.style.display =
        "block";


    resultContainer.innerHTML = `

        <div class="quiz-result-card">

            <div class="result-icon">

                ${
                    passed
                        ? "🎉"
                        : "📚"
                }

            </div>

            <h2>

                ${
                    passed
                        ? "Congratulations!"
                        : "Keep Learning!"
                }

            </h2>

            <p>

                You scored

                <strong>
                    ${score}/${total}
                </strong>

                (${percentage}%)

            </p>

            <div class="result-status">

                ${
                    passed
                        ? "PASSED"
                        : "NOT PASSED"
                }

            </div>

            ${
                passed
                    ? `
                        <p>
                            You have successfully passed
                            this quiz.
                        </p>
                    `
                    : `
                        <p>
                            You need at least 70% to pass.
                            Review the lessons and try again.
                        </p>
                    `
            }

            <div class="result-actions">

                <button
                    onclick="retakeQuiz()"
                >
                    Retake Quiz
                </button>

                <a
                    href="student-dashboard.html"
                >
                    Dashboard
                </a>

            </div>

        </div>

    `;

}


/* ==========================================
   16. RETAKE QUIZ
   ========================================== */

function retakeQuiz() {

    currentQuestion = 0;

    selectedAnswers =
        new Array(
            getCurrentQuestions().length
        ).fill(null);


    quizScore = 0;

    quizTimer = 30 * 60;


    const quizContainer =
        document.getElementById(
            "quizContainer"
        );


    const resultContainer =
        document.getElementById(
            "quizResult"
        );


    if (quizContainer) {

        quizContainer.style.display =
            "block";

    }


    if (resultContainer) {

        resultContainer.style.display =
            "none";

    }


    renderQuiz();

    startTimer();

}


/* ==========================================
   17. START APPLICATION
   ========================================== */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        initializeQuiz();

    }
);