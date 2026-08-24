/* ==========================================
   LEARNHUB - MAIN APPLICATION JAVASCRIPT
   SUPABASE CONNECTED VERSION
   ========================================== */


/* ==========================================
   1. SUPABASE CLIENT
   ========================================== */

function getSupabase() {

    if (
        typeof supabaseClient !== "undefined"
    ) {

        return supabaseClient;

    }

    if (
        typeof window.supabaseClient !== "undefined"
    ) {

        return window.supabaseClient;

    }

    console.error(
        "Supabase client not found. Make sure supabase-config.js is loaded before app.js."
    );

    return null;

}


/* ==========================================
   2. DEFAULT STUDENT DATA
   ========================================== */

const defaultStudent = {

    name: "Alex Johnson",

    email: "alex@example.com",

    enrolledCourses: [

        {
            id: 1,
            title: "Web Development",
            progress: 80,
            completedLessons: 19,
            totalLessons: 24
        },

        {
            id: 2,
            title: "UI/UX Design",
            progress: 65,
            completedLessons: 13,
            totalLessons: 20
        },

        {
            id: 3,
            title: "Digital Marketing",
            progress: 45,
            completedLessons: 8,
            totalLessons: 18
        },

        {
            id: 4,
            title: "Python Programming",
            progress: 20,
            completedLessons: 6,
            totalLessons: 30
        }

    ],

    certificates: [],

    quizResults: []

};


/* ==========================================
   3. INITIALIZE STUDENT
   ========================================== */

function initializeStudent() {

    const existingStudent =
        localStorage.getItem(
            "learnhubStudent"
        );


    if (!existingStudent) {

        localStorage.setItem(
            "learnhubStudent",
            JSON.stringify(defaultStudent)
        );

    }

}


/* ==========================================
   4. GET STUDENT
   ========================================== */

function getStudent() {

    const storedStudent =
        localStorage.getItem(
            "learnhubStudent"
        );


    if (!storedStudent) {

        initializeStudent();

        return JSON.parse(
            JSON.stringify(defaultStudent)
        );

    }


    try {

        const student =
            JSON.parse(storedStudent);


        if (
            !Array.isArray(
                student.enrolledCourses
            )
        ) {

            student.enrolledCourses = [];

        }


        if (
            !Array.isArray(
                student.certificates
            )
        ) {

            student.certificates = [];

        }


        if (
            !Array.isArray(
                student.quizResults
            )
        ) {

            student.quizResults = [];

        }


        return student;

    }

    catch (error) {

        console.error(
            "Unable to read student data:",
            error
        );


        initializeStudent();


        return JSON.parse(
            JSON.stringify(defaultStudent)
        );

    }

}


/* ==========================================
   5. SAVE STUDENT
   ========================================== */

function saveStudent(student) {

    localStorage.setItem(
        "learnhubStudent",
        JSON.stringify(student)
    );

}


/* ==========================================
   6. GET CURRENT SUPABASE USER
   ========================================== */

async function getCurrentUser() {

    const supabase =
        getSupabase();


    if (!supabase) {

        return null;

    }


    try {

        const {
            data,
            error
        } =
            await supabase.auth.getUser();


        if (error) {

            console.error(
                "Supabase user error:",
                error.message
            );

            return null;

        }


        return data.user || null;

    }

    catch (error) {

        console.error(
            "Unable to get Supabase user:",
            error
        );

        return null;

    }

}


/* ==========================================
   7. LOAD SUPABASE USER INTO LOCAL STUDENT
   ========================================== */

async function syncSupabaseUser() {

    const user =
        await getCurrentUser();


    if (!user) {

        return null;

    }


    const student =
        getStudent();


    const fullName =
        user.user_metadata?.full_name ||
        user.user_metadata?.name ||
        student.name ||
        "Student";


    student.name =
        fullName;


    student.email =
        user.email ||
        student.email;


    student.supabaseUserId =
        user.id;


    saveStudent(student);


    return student;

}


/* ==========================================
   8. UPDATE STUDENT NAME
   ========================================== */

function updateStudentName(name) {

    const student =
        getStudent();


    student.name =
        name;


    saveStudent(student);

}


/* ==========================================
   9. UPDATE SUPABASE PROFILE NAME
   ========================================== */

async function updateSupabaseUserName(name) {

    const supabase =
        getSupabase();


    if (!supabase) {

        return false;

    }


    try {

        const {
            error
        } =
            await supabase.auth.updateUser({

                data: {

                    full_name: name

                }

            });


        if (error) {

            console.error(
                "Unable to update Supabase profile:",
                error.message
            );

            return false;

        }


        return true;

    }

    catch (error) {

        console.error(
            "Supabase profile update failed:",
            error
        );

        return false;

    }

}


/* ==========================================
   10. GET COURSE BY ID
   ========================================== */

function getCourseById(courseId) {

    if (
        typeof courses === "undefined"
    ) {

        console.error(
            "courses-data.js must be loaded before app.js"
        );

        return null;

    }


    return courses.find(
        course =>
            Number(course.id) ===
            Number(courseId)
    );

}


/* ==========================================
   11. ENROLL COURSE
   ========================================== */

async function enrollInCourse(courseId) {

    const course =
        getCourseById(courseId);


    if (!course) {

        return false;

    }


    const student =
        getStudent();


    const alreadyEnrolled =
        student.enrolledCourses.some(
            enrolled =>
                Number(enrolled.id) ===
                Number(courseId)
        );


    if (alreadyEnrolled) {

        return false;

    }


    const newEnrollment = {

        id:
            course.id,

        title:
            course.title,

        progress:
            0,

        completedLessons:
            0,

        totalLessons:
            Number(course.lessons) || 0

    };


    student.enrolledCourses.push(
        newEnrollment
    );


    saveStudent(student);


    /* Save enrollment to Supabase */

    const supabase =
        getSupabase();


    if (supabase) {

        const user =
            await getCurrentUser();


        if (user) {

            try {

                const {
                    error
                } =
                    await supabase
                        .from("enrollments")
                        .insert({

                            user_id:
                                user.id,

                            course_id:
                                Number(course.id)

                        });


                if (error) {

                    console.warn(
                        "Supabase enrollment was not saved:",
                        error.message
                    );

                }

            }

            catch (error) {

                console.warn(
                    "Supabase enrollment error:",
                    error
                );

            }

        }

    }


    return true;

}


/* ==========================================
   12. CHECK COURSE ENROLLMENT
   ========================================== */

function isCourseEnrolled(courseId) {

    const student =
        getStudent();


    return student.enrolledCourses.some(
        course =>
            Number(course.id) ===
            Number(courseId)
    );

}


/* ==========================================
   13. UPDATE COURSE PROGRESS
   ========================================== */

function updateCourseProgress(
    courseId,
    completedLessons
) {

    const student =
        getStudent();


    const enrolledCourse =
        student.enrolledCourses.find(
            course =>
                Number(course.id) ===
                Number(courseId)
        );


    if (!enrolledCourse) {

        return false;

    }


    let completed =
        Number(completedLessons) || 0;


    let total =
        Number(enrolledCourse.totalLessons) || 0;


    if (total <= 0) {

        return false;

    }


    if (completed < 0) {

        completed = 0;

    }


    if (completed > total) {

        completed = total;

    }


    enrolledCourse.completedLessons =
        completed;


    enrolledCourse.progress =
        Math.round(
            (completed / total) * 100
        );


    if (
        enrolledCourse.progress >= 100
    ) {

        generateCertificate(
            enrolledCourse.id,
            enrolledCourse.title
        );

    }


    saveStudent(student);


    return true;

}


/* ==========================================
   14. GET OVERALL PROGRESS
   ========================================== */

function getOverallProgress() {

    const student =
        getStudent();


    if (
        student.enrolledCourses.length === 0
    ) {

        return 0;

    }


    let totalProgress = 0;


    student.enrolledCourses.forEach(
        course => {

            totalProgress +=
                Number(course.progress) || 0;

        }
    );


    return Math.round(
        totalProgress /
        student.enrolledCourses.length
    );

}


/* ==========================================
   15. GET COMPLETED LESSONS
   ========================================== */

function getCompletedLessons() {

    const student =
        getStudent();


    return student.enrolledCourses.reduce(
        (total, course) => {

            return total +
                (
                    Number(
                        course.completedLessons
                    ) || 0
                );

        },
        0
    );

}


/* ==========================================
   16. GET ENROLLED COURSE COUNT
   ========================================== */

function getEnrolledCourseCount() {

    const student =
        getStudent();


    return student.enrolledCourses.length;

}


/* ==========================================
   17. GET CERTIFICATE COUNT
   ========================================== */

function getCertificateCount() {

    const student =
        getStudent();


    return student.certificates.length;

}


/* ==========================================
   18. SAVE QUIZ RESULT
   ========================================== */

function saveQuizResult(
    courseId,
    courseName,
    score,
    totalQuestions
) {

    const student =
        getStudent();


    const total =
        Number(totalQuestions) || 0;


    const finalScore =
        Number(score) || 0;


    if (total <= 0) {

        return null;

    }


    const percentage =
        Math.round(
            (finalScore / total) * 100
        );


    const passed =
        percentage >= 70;


    const result = {

        id:
            "QUIZ-" +
            Date.now(),

        courseId:
            Number(courseId),

        courseName:
            courseName,

        score:
            finalScore,

        total:
            total,

        totalQuestions:
            total,

        percentage:
            percentage,

        passed:
            passed,

        date:
            new Date().toLocaleDateString(
                "en-NG",
                {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                }
            )

    };


    student.quizResults.push(
        result
    );


    saveStudent(student);


    return result;

}


/* ==========================================
   19. GET QUIZ RESULTS
   ========================================== */

function getQuizResults() {

    const student =
        getStudent();


    return student.quizResults || [];

}


/* ==========================================
   20. GENERATE CERTIFICATE
   ========================================== */

function generateCertificate(
    courseId,
    courseName
) {

    const student =
        getStudent();


    const existingCertificate =
        student.certificates.find(
            certificate =>
                Number(
                    certificate.courseId
                ) ===
                Number(courseId)
        );


    if (existingCertificate) {

        return existingCertificate;

    }


    const enrolledCourse =
        student.enrolledCourses.find(
            course =>
                Number(course.id) ===
                Number(courseId)
        );


    if (
        !enrolledCourse ||
        Number(enrolledCourse.progress) < 100
    ) {

        return null;

    }


    const certificate = {

        id:
            "LH-" +
            String(courseId).padStart(
                2,
                "0"
            ) +
            "-" +
            new Date().getFullYear() +
            "-" +
            Math.floor(
                10000 +
                Math.random() * 90000
            ),

        courseId:
            Number(courseId),

        course:
            courseName,

        date:
            new Date().toLocaleDateString(
                "en-NG",
                {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                }
            )

    };


    student.certificates.push(
        certificate
    );


    saveStudent(student);


    return certificate;

}


/* ==========================================
   21. CHECK COURSE COMPLETION
   ========================================== */

function isCourseCompleted(courseId) {

    const student =
        getStudent();


    const course =
        student.enrolledCourses.find(
            item =>
                Number(item.id) ===
                Number(courseId)
        );


    if (!course) {

        return false;

    }


    return Number(course.progress) >= 100;

}


/* ==========================================
   22. GET CERTIFICATE
   ========================================== */

function getCertificate(courseId) {

    const student =
        getStudent();


    return student.certificates.find(
        certificate =>
            Number(
                certificate.courseId
            ) ===
            Number(courseId)
    ) || null;

}


/* ==========================================
   23. LOGIN STATE
   ========================================== */

function isLoggedIn() {

    return (
        localStorage.getItem(
            "learnhubLoggedIn"
        ) === "true"
    );

}


/* ==========================================
   24. LOGIN STUDENT
   ========================================== */

async function loginStudent(
    email,
    password
) {

    const supabase =
        getSupabase();


    if (!email || !password) {

        return false;

    }


    /* Supabase Login */

    if (supabase) {

        try {

            const {
                data,
                error
            } =
                await supabase.auth.signInWithPassword({

                    email:
                        email,

                    password:
                        password

                });


            if (error) {

                console.error(
                    "Login failed:",
                    error.message
                );

                alert(
                    error.message
                );

                return false;

            }


            localStorage.setItem(
                "learnhubLoggedIn",
                "true"
            );


            localStorage.setItem(
                "learnhubUserEmail",
                email
            );


            await syncSupabaseUser();


            return true;

        }

        catch (error) {

            console.error(
                "Supabase login error:",
                error
            );

            return false;

        }

    }


    /* Local fallback */

    localStorage.setItem(
        "learnhubLoggedIn",
        "true"
    );


    localStorage.setItem(
        "learnhubUserEmail",
        email
    );


    return true;

}


/* ==========================================
   25. LOGOUT
   ========================================== */

async function logoutStudent() {

    const supabase =
        getSupabase();


    if (supabase) {

        try {

            await supabase.auth.signOut();

        }

        catch (error) {

            console.error(
                "Supabase logout error:",
                error
            );

        }

    }


    localStorage.removeItem(
        "learnhubLoggedIn"
    );


    localStorage.removeItem(
        "learnhubUserEmail"
    );


    window.location.href =
        "login.html";

}


/* ==========================================
   26. PROTECT PAGE
   ========================================== */

async function protectPage() {

    const supabase =
        getSupabase();


    if (supabase) {

        const user =
            await getCurrentUser();


        if (!user) {

            window.location.href =
                "login.html";

            return false;

        }


        localStorage.setItem(
            "learnhubLoggedIn",
            "true"
        );


        await syncSupabaseUser();


        return true;

    }


    if (!isLoggedIn()) {

        window.location.href =
            "login.html";

        return false;

    }


    return true;

}


/* ==========================================
   27. UPDATE DASHBOARD STATS
   ========================================== */

function updateDashboardStats() {

    const courseCount =
        document.getElementById(
            "courseCount"
        );


    const lessonCount =
        document.getElementById(
            "lessonCount"
        );


    const certificateCount =
        document.getElementById(
            "certificateCount"
        );


    const overallProgress =
        document.getElementById(
            "overallProgress"
        );


    if (courseCount) {

        courseCount.textContent =
            getEnrolledCourseCount();

    }


    if (lessonCount) {

        lessonCount.textContent =
            getCompletedLessons();

    }


    if (certificateCount) {

        certificateCount.textContent =
            getCertificateCount();

    }


    if (overallProgress) {

        overallProgress.textContent =
            getOverallProgress() +
            "%";

    }

}


/* ==========================================
   28. DISPLAY STUDENT NAME
   ========================================== */

function displayStudentName() {

    const student =
        getStudent();


    const elements =
        document.querySelectorAll(
            "[data-student-name]"
        );


    elements.forEach(
        element => {

            element.textContent =
                student.name;

        }
    );

}


/* ==========================================
   29. GET CERTIFICATE URL
   ========================================== */

function getCertificateUrl(courseId) {

    return (
        "certificate.html?course=" +
        encodeURIComponent(courseId)
    );

}


/* ==========================================
   30. INITIALIZE APPLICATION
   ========================================== */

document.addEventListener(
    "DOMContentLoaded",
    async function () {

        initializeStudent();

        await syncSupabaseUser();

        displayStudentName();

        updateDashboardStats();

    }
);