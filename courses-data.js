/* =========================================================
   LEARNHUB - COURSES DATA
   COURSES 1 - 4
   ========================================================= */

const courses = [

/* =========================================================
   COURSE 1
   ========================================================= */

{
    id: 1,

    title: "Complete Web Development Course",

    category: "Development",

    level: "Beginner",

    duration: "8h 30m",

    lessons: 6,

    description:
        "Learn the fundamentals of web development and how to build modern websites using HTML, CSS and JavaScript.",

    lessonsData: [

        {
            id: 1,

            title: "Introduction to Web Development",

            material: `
                <h3>What is Web Development?</h3>

                <p>
                Web development is the process of creating and maintaining
                websites and web applications. It involves technologies
                such as HTML, CSS and JavaScript.
                </p>

                <h3>Frontend Development</h3>

                <p>
                Frontend development focuses on everything users see and
                interact with in a website. HTML provides the structure,
                CSS controls the appearance, and JavaScript adds
                interactivity.
                </p>

                <h3>Backend Development</h3>

                <p>
                Backend development handles the server, databases,
                authentication and other operations that happen behind
                the scenes.
                </p>
            `,

            quiz: [

                {
                    question: "What is web development?",
                    options: [
                        "The process of creating websites and web applications",
                        "The process of repairing computers",
                        "The process of designing buildings",
                        "The process of creating mobile networks"
                    ],
                    answer: 0
                },

                {
                    question: "Which technology provides structure to a webpage?",
                    options: [
                        "CSS",
                        "HTML",
                        "JavaScript",
                        "SQL"
                    ],
                    answer: 1
                },

                {
                    question: "What does CSS mainly control?",
                    options: [
                        "Database records",
                        "Server security",
                        "The appearance of webpages",
                        "User passwords"
                    ],
                    answer: 2
                },

                {
                    question: "What is frontend development concerned with?",
                    options: [
                        "What users see and interact with",
                        "Only databases",
                        "Computer hardware",
                        "Internet cables"
                    ],
                    answer: 0
                },

                {
                    question: "Which area handles databases and server operations?",
                    options: [
                        "Frontend",
                        "Graphic design",
                        "Backend",
                        "Typography"
                    ],
                    answer: 2
                }

            ]
        },


        {
            id: 2,

            title: "HTML Fundamentals",

            material: `
                <h3>Understanding HTML</h3>

                <p>
                HTML stands for HyperText Markup Language. It is used to
                structure content on webpages.
                </p>

                <p>
                HTML uses elements such as headings, paragraphs, links,
                images, lists and buttons.
                </p>

                <h3>Basic HTML Structure</h3>

                <p>
                A normal HTML document contains the DOCTYPE declaration,
                html element, head section and body section.
                </p>
            `,

            quiz: [

                {
                    question: "What does HTML stand for?",
                    options: [
                        "HyperText Markup Language",
                        "HighText Machine Language",
                        "Hyperlink Text Management Language",
                        "Home Tool Markup Language"
                    ],
                    answer: 0
                },

                {
                    question: "Which HTML element is normally used for the main heading?",
                    options: [
                        "<p>",
                        "<h1>",
                        "<div>",
                        "<a>"
                    ],
                    answer: 1
                },

                {
                    question: "Which element creates a paragraph?",
                    options: [
                        "<p>",
                        "<img>",
                        "<ul>",
                        "<button>"
                    ],
                    answer: 0
                },

                {
                    question: "Where is visible webpage content normally placed?",
                    options: [
                        "<head>",
                        "<title>",
                        "<body>",
                        "<meta>"
                    ],
                    answer: 2
                },

                {
                    question: "Which HTML element is used to create a link?",
                    options: [
                        "<link>",
                        "<url>",
                        "<a>",
                        "<href>"
                    ],
                    answer: 2
                }

            ]
        },


        {
            id: 3,

            title: "CSS Fundamentals",

            material: `
                <h3>Introduction to CSS</h3>

                <p>
                CSS stands for Cascading Style Sheets. It is used to
                control the appearance and layout of HTML elements.
                </p>

                <p>
                CSS can change colors, fonts, spacing, borders, sizes
                and positioning.
                </p>

                <h3>CSS Selectors</h3>

                <p>
                Selectors tell CSS which HTML elements should receive
                particular styles. Common selectors include element,
                class and ID selectors.
                </p>
            `,

            quiz: [

                {
                    question: "What does CSS stand for?",
                    options: [
                        "Computer Style System",
                        "Cascading Style Sheets",
                        "Creative Styling System",
                        "Computer Sheet Style"
                    ],
                    answer: 1
                },

                {
                    question: "What is CSS mainly used for?",
                    options: [
                        "Styling webpages",
                        "Creating databases",
                        "Sending emails",
                        "Managing servers"
                    ],
                    answer: 0
                },

                {
                    question: "Which CSS property changes text color?",
                    options: [
                        "font",
                        "background",
                        "color",
                        "text"
                    ],
                    answer: 2
                },

                {
                    question: "What does a CSS selector identify?",
                    options: [
                        "The HTML elements to style",
                        "The website server",
                        "A database",
                        "An internet connection"
                    ],
                    answer: 0
                },

                {
                    question: "Which selector begins with a dot?",
                    options: [
                        "ID selector",
                        "Class selector",
                        "Element selector",
                        "Universal selector"
                    ],
                    answer: 1
                }

            ]
        },


        {
            id: 4,

            title: "Responsive Web Design",

            material: `
                <h3>What is Responsive Design?</h3>

                <p>
                Responsive web design allows a website to adapt to
                different screen sizes such as phones, tablets and
                desktop computers.
                </p>

                <h3>Why Responsive Design Matters</h3>

                <p>
                Users access websites from many different devices.
                A responsive website provides a better experience
                regardless of the device being used.
                </p>

                <h3>Media Queries</h3>

                <p>
                CSS media queries allow developers to apply different
                styles depending on screen size and other conditions.
                </p>
            `,

            quiz: [

                {
                    question: "What is responsive web design?",
                    options: [
                        "A website that adapts to different screen sizes",
                        "A website that only works on computers",
                        "A website without CSS",
                        "A website without images"
                    ],
                    answer: 0
                },

                {
                    question: "Which devices can benefit from responsive design?",
                    options: [
                        "Only desktop computers",
                        "Only tablets",
                        "Phones, tablets and computers",
                        "Only televisions"
                    ],
                    answer: 2
                },

                {
                    question: "What CSS feature is commonly used for responsive layouts?",
                    options: [
                        "Media queries",
                        "HTML forms",
                        "JavaScript alerts",
                        "SQL queries"
                    ],
                    answer: 0
                },

                {
                    question: "Why is responsive design important?",
                    options: [
                        "It improves the user experience across devices",
                        "It removes HTML",
                        "It prevents websites from loading",
                        "It removes all images"
                    ],
                    answer: 0
                },

                {
                    question: "A responsive website should work well on:",
                    options: [
                        "Only one screen size",
                        "Different screen sizes",
                        "Only large monitors",
                        "Only mobile phones"
                    ],
                    answer: 1
                }

            ]
        },


        {
            id: 5,

            title: "JavaScript Basics",

            material: `
                <h3>Introduction to JavaScript</h3>

                <p>
                JavaScript is a programming language commonly used to
                make webpages interactive.
                </p>

                <p>
                JavaScript can respond to user actions, change webpage
                content, validate forms and create dynamic features.
                </p>

                <h3>Variables</h3>

                <p>
                Variables are used to store information. JavaScript
                provides declarations such as let and const for creating
                variables.
                </p>
            `,

            quiz: [

                {
                    question: "What is JavaScript commonly used for?",
                    options: [
                        "Adding interactivity to webpages",
                        "Painting buildings",
                        "Creating physical keyboards",
                        "Replacing HTML completely"
                    ],
                    answer: 0
                },

                {
                    question: "Which keyword can declare a JavaScript variable?",
                    options: [
                        "let",
                        "style",
                        "html",
                        "design"
                    ],
                    answer: 0
                },

                {
                    question: "Which keyword declares a value that should not be reassigned?",
                    options: [
                        "var",
                        "const",
                        "change",
                        "fixed"
                    ],
                    answer: 1
                },

                {
                    question: "JavaScript can respond to:",
                    options: [
                        "User actions",
                        "Only printers",
                        "Only images",
                        "Only databases"
                    ],
                    answer: 0
                },

                {
                    question: "Which language adds programming behavior to webpages?",
                    options: [
                        "HTML",
                        "CSS",
                        "JavaScript",
                        "XML"
                    ],
                    answer: 2
                }

            ]
        },


        {
            id: 6,

            title: "Final Web Development Project",

            material: `
                <h3>Building a Website Project</h3>

                <p>
                A complete website combines HTML, CSS and JavaScript.
                HTML creates the structure, CSS styles the interface,
                while JavaScript provides interactive functionality.
                </p>

                <p>
                Before publishing a website, developers should test
                links, buttons, forms, responsiveness and general
                functionality.
                </p>
            `,

            quiz: [

                {
                    question: "Which three technologies are central to this course?",
                    options: [
                        "HTML, CSS and JavaScript",
                        "Excel, Word and PowerPoint",
                        "Python, C and Java",
                        "SQL, PHP and Photoshop"
                    ],
                    answer: 0
                },

                {
                    question: "What creates the structure of a webpage?",
                    options: [
                        "CSS",
                        "JavaScript",
                        "HTML",
                        "Database"
                    ],
                    answer: 2
                },

                {
                    question: "What should developers test before publishing?",
                    options: [
                        "Only the logo",
                        "Links, buttons, forms and responsiveness",
                        "Only the background",
                        "Only the footer"
                    ],
                    answer: 1
                },

                {
                    question: "What gives a website interactive behavior?",
                    options: [
                        "HTML",
                        "CSS",
                        "JavaScript",
                        "Images"
                    ],
                    answer: 2
                },

                {
                    question: "What is one purpose of testing a website?",
                    options: [
                        "To find problems before users encounter them",
                        "To remove all content",
                        "To delete the website",
                        "To prevent users from accessing it"
                    ],
                    answer: 0
                }

            ]
        }

    ]
},


/* =========================================================
   COURSE 2
   ========================================================= */

{
    id: 2,

    title: "Graphic Design Fundamentals",

    category: "Design",

    level: "Beginner",

    duration: "7h 20m",

    lessons: 6,

    description:
        "Learn the principles of graphic design, color, typography, composition and visual communication.",

    lessonsData: [

        {
            id: 1,

            title: "Introduction to Graphic Design",

            material: `
                <h3>What is Graphic Design?</h3>

                <p>
                Graphic design is the process of using visual elements
                to communicate ideas and information.
                </p>

                <p>
                Designers work with text, images, shapes, colors and
                layouts to create visual messages.
                </p>
            `,

            quiz: [

                {
                    question: "What is graphic design primarily concerned with?",
                    options: [
                        "Visual communication",
                        "Computer repair",
                        "Database management",
                        "Network installation"
                    ],
                    answer: 0
                },

                {
                    question: "Which of these is a visual design element?",
                    options: [
                        "Color",
                        "Database",
                        "Password",
                        "Server"
                    ],
                    answer: 0
                },

                {
                    question: "What can graphic design communicate?",
                    options: [
                        "Ideas and information",
                        "Only computer errors",
                        "Only numbers",
                        "Only passwords"
                    ],
                    answer: 0
                },

                {
                    question: "Which element can be used to organize information visually?",
                    options: [
                        "Layout",
                        "Keyboard",
                        "Hard drive",
                        "Router"
                    ],
                    answer: 0
                },

                {
                    question: "A graphic designer commonly works with:",
                    options: [
                        "Text and images",
                        "Engine parts",
                        "Electrical cables",
                        "Plumbing tools"
                    ],
                    answer: 0
                }

            ]
        },


        {
            id: 2,

            title: "Design Principles",

            material: `
                <h3>Basic Design Principles</h3>

                <p>
                Good design uses principles such as balance, contrast,
                alignment, repetition and hierarchy.
                </p>

                <p>
                These principles help designers create visual layouts
                that are clear, attractive and easy to understand.
                </p>
            `,

            quiz: [

                {
                    question: "Which principle helps organize elements along a visual line?",
                    options: [
                        "Alignment",
                        "Distortion",
                        "Compression",
                        "Rotation"
                    ],
                    answer: 0
                },

                {
                    question: "What does contrast help create?",
                    options: [
                        "Visual distinction",
                        "Computer storage",
                        "Internet access",
                        "File backups"
                    ],
                    answer: 0
                },

                {
                    question: "Which principle involves repeating visual elements?",
                    options: [
                        "Repetition",
                        "Deletion",
                        "Compression",
                        "Cropping"
                    ],
                    answer: 0
                },

                {
                    question: "Visual hierarchy helps users:",
                    options: [
                        "Know what information is most important",
                        "Connect to Wi-Fi",
                        "Save files",
                        "Install software"
                    ],
                    answer: 0
                },

                {
                    question: "Balance in design refers to:",
                    options: [
                        "Distribution of visual weight",
                        "Computer speed",
                        "File size",
                        "Internet speed"
                    ],
                    answer: 0
                }

            ]
        },


        {
            id: 3,

            title: "Color Theory",

            material: `
                <h3>Understanding Color</h3>

                <p>
                Color is an important part of visual communication.
                Designers use color combinations to create mood,
                emphasis and visual consistency.
                </p>

                <p>
                Primary colors are traditionally red, yellow and blue.
                Colors can also be described as warm or cool.
                </p>
            `,

            quiz: [

                {
                    question: "Why is color important in design?",
                    options: [
                        "It can communicate mood and emphasis",
                        "It increases computer storage",
                        "It creates databases",
                        "It replaces typography"
                    ],
                    answer: 0
                },

                {
                    question: "Which is traditionally considered a primary color?",
                    options: [
                        "Red",
                        "Purple",
                        "Pink",
                        "Brown"
                    ],
                    answer: 0
                },

                {
                    question: "Which group contains traditional primary colors?",
                    options: [
                        "Red, yellow and blue",
                        "Green, purple and orange",
                        "Black, white and gray",
                        "Pink, brown and gold"
                    ],
                    answer: 0
                },

                {
                    question: "Colors can be described as:",
                    options: [
                        "Warm or cool",
                        "Large or small",
                        "Fast or slow",
                        "Long or short"
                    ],
                    answer: 0
                },

                {
                    question: "A consistent color palette can help create:",
                    options: [
                        "Visual identity",
                        "Computer memory",
                        "A database",
                        "A password"
                    ],
                    answer: 0
                }

            ]
        },


        {
            id: 4,

            title: "Typography",

            material: `
                <h3>Typography</h3>

                <p>
                Typography is the art and technique of arranging text
                so that it is readable, clear and visually appealing.
                </p>

                <p>
                Font choice, size, spacing and hierarchy are important
                considerations when designing with text.
                </p>
            `,

            quiz: [

                {
                    question: "What is typography?",
                    options: [
                        "The arrangement and styling of text",
                        "The creation of databases",
                        "Photo storage",
                        "Video editing"
                    ],
                    answer: 0
                },

                {
                    question: "What is an important consideration when choosing a font?",
                    options: [
                        "Readability",
                        "Computer brand",
                        "Internet provider",
                        "Hard-drive size"
                    ],
                    answer: 0
                },

                {
                    question: "Typography can help create:",
                    options: [
                        "Visual hierarchy",
                        "Internet connection",
                        "Computer memory",
                        "Database tables"
                    ],
                    answer: 0
                },

                {
                    question: "Spacing between lines of text affects:",
                    options: [
                        "Readability",
                        "Battery life",
                        "File storage",
                        "Internet speed"
                    ],
                    answer: 0
                },

                {
                    question: "Why should designers avoid difficult-to-read fonts?",
                    options: [
                        "They can make information harder to understand",
                        "They use too much electricity",
                        "They delete images",
                        "They stop websites from loading"
                    ],
                    answer: 0
                }

            ]
        },


        {
            id: 5,

            title: "Layout and Composition",

            material: `
                <h3>Design Layout</h3>

                <p>
                Layout refers to how visual elements are positioned
                within a design.
                </p>

                <p>
                A strong composition guides the viewer's attention and
                makes information easier to understand.
                </p>
            `,

            quiz: [

                {
                    question: "What does layout describe?",
                    options: [
                        "The arrangement of visual elements",
                        "The computer's operating system",
                        "The size of a database",
                        "Internet speed"
                    ],
                    answer: 0
                },

                {
                    question: "A good composition should guide:",
                    options: [
                        "The viewer's attention",
                        "The computer's processor",
                        "The internet connection",
                        "The printer's ink"
                    ],
                    answer: 0
                },

                {
                    question: "Why is spacing useful in a layout?",
                    options: [
                        "It prevents the design from feeling overcrowded",
                        "It increases storage",
                        "It changes the computer",
                        "It creates passwords"
                    ],
                    answer: 0
                },

                {
                    question: "Alignment helps a design look:",
                    options: [
                        "Organized",
                        "Broken",
                        "Random",
                        "Invisible"
                    ],
                    answer: 0
                },

                {
                    question: "A successful layout makes information:",
                    options: [
                        "Easier to understand",
                        "Impossible to read",
                        "Hidden",
                        "Unrelated"
                    ],
                    answer: 0
                }

            ]
        },


        {
            id: 6,

            title: "Creating a Design Project",

            material: `
                <h3>Putting Design Skills Together</h3>

                <p>
                A complete design project combines typography, color,
                layout, imagery and design principles.
                </p>

                <p>
                Before completing a project, designers should review
                their work for consistency, readability and visual
                balance.
                </p>
            `,

            quiz: [

                {
                    question: "What should a complete design project combine?",
                    options: [
                        "Color, typography, layout and imagery",
                        "Only text",
                        "Only photographs",
                        "Only borders"
                    ],
                    answer: 0
                },

                {
                    question: "What should designers check before completing a project?",
                    options: [
                        "Readability and consistency",
                        "Only file size",
                        "Only the computer model",
                        "Only the background"
                    ],
                    answer: 0
                },

                {
                    question: "Why is consistency important?",
                    options: [
                        "It makes the design feel unified",
                        "It removes all text",
                        "It deletes images",
                        "It prevents printing"
                    ],
                    answer: 0
                },

                {
                    question: "Which design element controls the appearance of written content?",
                    options: [
                        "Typography",
                        "Database",
                        "Server",
                        "Router"
                    ],
                    answer: 0
                },

                {
                    question: "A final design review should identify:",
                    options: [
                        "Problems that need correction",
                        "New computer hardware",
                        "Internet passwords",
                        "Database servers"
                    ],
                    answer: 0
                }

            ]
        }

    ]
},


/* =========================================================
   COURSE 3
   ========================================================= */

{
    id: 3,

    title: "Digital Marketing Masterclass",

    category: "Marketing",

    level: "Intermediate",

    duration: "6h 45m",

    lessons: 6,

    description:
        "Learn how businesses use digital platforms, content, social media and analytics to reach customers.",

    lessonsData: [

        {
            id: 1,

            title: "Introduction to Digital Marketing",

            material: `
                <h3>Digital Marketing</h3>

                <p>
                Digital marketing involves promoting products, services
                or brands through digital channels.
                </p>

                <p>
                Common channels include websites, search engines,
                email and social media platforms.
                </p>
            `,

            quiz: [

                {
                    question: "What is digital marketing?",
                    options: [
                        "Marketing through digital channels",
                        "Marketing only through newspapers",
                        "Selling computers",
                        "Repairing websites"
                    ],
                    answer: 0
                },

                {
                    question: "Which is a digital marketing channel?",
                    options: [
                        "Social media",
                        "Road construction",
                        "Plumbing",
                        "Car repair"
                    ],
                    answer: 0
                },

                {
                    question: "What can digital marketing promote?",
                    options: [
                        "Products, services and brands",
                        "Only computers",
                        "Only books",
                        "Only houses"
                    ],
                    answer: 0
                },

                {
                    question: "Which platform can businesses use to communicate with customers online?",
                    options: [
                        "Email",
                        "Hammer",
                        "Printer cable",
                        "Keyboard"
                    ],
                    answer: 0
                },

                {
                    question: "Why do businesses use digital marketing?",
                    options: [
                        "To reach potential customers",
                        "To repair hardware",
                        "To build roads",
                        "To manufacture phones"
                    ],
                    answer: 0
                }

            ]
        },


        {
            id: 2,

            title: "Understanding Your Audience",

            material: `
                <h3>Target Audience</h3>

                <p>
                A target audience is the group of people a business
                wants to reach with its product, service or message.
                </p>

                <p>
                Understanding customers helps marketers create content
                that addresses their needs, interests and problems.
                </p>
            `,

            quiz: [

                {
                    question: "What is a target audience?",
                    options: [
                        "The group a business wants to reach",
                        "A company's employees only",
                        "A computer network",
                        "A website's code"
                    ],
                    answer: 0
                },

                {
                    question: "Why should marketers understand their audience?",
                    options: [
                        "To create relevant messages",
                        "To repair computers",
                        "To write code",
                        "To design databases"
                    ],
                    answer: 0
                },

                {
                    question: "Customer needs can help marketers decide:",
                    options: [
                        "What content to create",
                        "Which computer to buy",
                        "How to repair a phone",
                        "How to build a road"
                    ],
                    answer: 0
                },

                {
                    question: "Which can describe an audience?",
                    options: [
                        "Interests",
                        "Keyboard type",
                        "Printer speed",
                        "Hard-drive brand"
                    ],
                    answer: 0
                },

                {
                    question: "Good audience research helps a campaign become more:",
                    options: [
                        "Relevant",
                        "Confusing",
                        "Random",
                        "Invisible"
                    ],
                    answer: 0
                }

            ]
        },


        {
            id: 3,

            title: "Content Marketing",

            material: `
                <h3>Content Marketing</h3>

                <p>
                Content marketing involves creating and sharing useful
                information to attract and engage an audience.
                </p>

                <p>
                Examples include blog posts, videos, guides, social
                media posts and educational materials.
                </p>
            `,

            quiz: [

                {
                    question: "What is content marketing?",
                    options: [
                        "Creating useful content to attract an audience",
                        "Repairing computers",
                        "Selling internet cables",
                        "Building websites only"
                    ],
                    answer: 0
                },

                {
                    question: "Which is an example of content?",
                    options: [
                        "A blog post",
                        "A keyboard",
                        "A computer mouse",
                        "A router"
                    ],
                    answer: 0
                },

                {
                    question: "Good marketing content should provide:",
                    options: [
                        "Value to the audience",
                        "Confusion",
                        "Incorrect information",
                        "Unrelated material"
                    ],
                    answer: 0
                },

                {
                    question: "Content can help a business:",
                    options: [
                        "Engage its audience",
                        "Repair vehicles",
                        "Manufacture computers",
                        "Install electricity"
                    ],
                    answer: 0
                },

                {
                    question: "Educational guides are examples of:",
                    options: [
                        "Content marketing materials",
                        "Computer hardware",
                        "Operating systems",
                        "Payment gateways"
                    ],
                    answer: 0
                }

            ]
        },


        {
            id: 4,

            title: "Social Media Marketing",

            material: `
                <h3>Social Media Marketing</h3>

                <p>
                Social media marketing uses social platforms to build
                awareness, communicate with audiences and promote
                products or services.
                </p>

                <p>
                Successful social media marketing requires consistency,
                useful content and engagement with followers.
                </p>
            `,

            quiz: [

                {
                    question: "What is social media marketing used for?",
                    options: [
                        "Building awareness and engaging audiences",
                        "Repairing phones",
                        "Creating databases",
                        "Installing computers"
                    ],
                    answer: 0
                },

                {
                    question: "What is important for social media growth?",
                    options: [
                        "Consistency",
                        "Silence",
                        "Random posting only",
                        "Ignoring followers"
                    ],
                    answer: 0
                },

                {
                    question: "Why should businesses engage with followers?",
                    options: [
                        "To build relationships",
                        "To delete their accounts",
                        "To stop communication",
                        "To hide their products"
                    ],
                    answer: 0
                },

                {
                    question: "Social media can help increase:",
                    options: [
                        "Brand awareness",
                        "Computer storage",
                        "Battery capacity",
                        "Internet cables"
                    ],
                    answer: 0
                },

                {
                    question: "A social media strategy should include:",
                    options: [
                        "Useful content and audience engagement",
                        "Only advertisements",
                        "No communication",
                        "Random messages"
                    ],
                    answer: 0
                }

            ]
        },


        {
            id: 5,

            title: "Email Marketing",

            material: `
                <h3>Email Marketing</h3>

                <p>
                Email marketing allows businesses to communicate
                directly with people through email.
                </p>

                <p>
                Businesses can use email to send newsletters,
                announcements, educational information and offers.
                </p>
            `,

            quiz: [

                {
                    question: "What is email marketing?",
                    options: [
                        "Marketing through email communication",
                        "Marketing through radio only",
                        "Repairing email servers",
                        "Designing keyboards"
                    ],
                    answer: 0
                },

                {
                    question: "What can businesses send through email?",
                    options: [
                        "Newsletters and offers",
                        "Computer processors",
                        "Electricity",
                        "Road signs"
                    ],
                    answer: 0
                },

                {
                    question: "Email allows businesses to communicate:",
                    options: [
                        "Directly with subscribers",
                        "Only with employees",
                        "Only with computers",
                        "Only with banks"
                    ],
                    answer: 0
                },

                {
                    question: "A newsletter is commonly sent through:",
                    options: [
                        "Email",
                        "CSS",
                        "HTML compiler",
                        "Router"
                    ],
                    answer: 0
                },

                {
                    question: "Useful email content can help maintain:",
                    options: [
                        "Audience relationships",
                        "Computer hardware",
                        "Network cables",
                        "Printer ink"
                    ],
                    answer: 0
                }

            ]
        },


        {
            id: 6,

            title: "Marketing Analytics",

            material: `
                <h3>Marketing Analytics</h3>

                <p>
                Marketing analytics involves examining data to understand
                how marketing campaigns perform.
                </p>

                <p>
                Marketers can study metrics such as website visits,
                engagement, clicks, conversions and sales.
                </p>
            `,

            quiz: [

                {
                    question: "What is marketing analytics?",
                    options: [
                        "Using data to evaluate marketing performance",
                        "Creating computer hardware",
                        "Writing novels",
                        "Repairing phones"
                    ],
                    answer: 0
                },

                {
                    question: "Which is a marketing metric?",
                    options: [
                        "Website visits",
                        "Keyboard weight",
                        "Screen thickness",
                        "Computer temperature"
                    ],
                    answer: 0
                },

                {
                    question: "Why do marketers study campaign data?",
                    options: [
                        "To understand performance",
                        "To repair computers",
                        "To build websites",
                        "To manufacture phones"
                    ],
                    answer: 0
                },

                {
                    question: "Conversions can indicate:",
                    options: [
                        "Desired actions taken by users",
                        "Computer speed",
                        "Internet cable length",
                        "Screen resolution"
                    ],
                    answer: 0
                },

                {
                    question: "Analytics can help marketers make:",
                    options: [
                        "Better decisions",
                        "Random decisions",
                        "Hardware repairs",
                        "Electrical connections"
                    ],
                    answer: 0
                }

            ]
        }

    ]
},


/* =========================================================
   COURSE 4
   ========================================================= */

{
    id: 4,

    title: "Business Management Essentials",

    category: "Business",

    level: "Intermediate",

    duration: "7h 10m",

    lessons: 6,

    description:
        "Develop practical knowledge of business planning, leadership, customers, finance and business growth.",

    lessonsData: [

        {
            id: 1,

            title: "Introduction to Business Management",

            material: `
                <h3>Business Management</h3>

                <p>
                Business management involves planning, organizing and
                controlling business activities to achieve specific goals.
                </p>

                <p>
                Effective management helps organizations use their people,
                finances and resources efficiently.
                </p>
            `,

            quiz: [

                {
                    question: "What is business management?",
                    options: [
                        "Planning and organizing business activities",
                        "Only selling products",
                        "Repairing computers",
                        "Creating websites"
                    ],
                    answer: 0
                },

                {
                    question: "What does effective management help organizations use efficiently?",
                    options: [
                        "People and resources",
                        "Only computers",
                        "Only vehicles",
                        "Only buildings"
                    ],
                    answer: 0
                },

                {
                    question: "Businesses normally operate to achieve:",
                    options: [
                        "Specific goals",
                        "No goals",
                        "Only entertainment",
                        "Random results"
                    ],
                    answer: 0
                },

                {
                    question: "Which is a management activity?",
                    options: [
                        "Planning",
                        "Ignoring",
                        "Guessing",
                        "Avoiding decisions"
                    ],
                    answer: 0
                },

                {
                    question: "Good management can improve:",
                    options: [
                        "Business efficiency",
                        "Confusion",
                        "Waste",
                        "Poor communication"
                    ],
                    answer: 0
                }

            ]
        },


        {
            id: 2,

            title: "Business Planning",

            material: `
                <h3>Business Plans</h3>

                <p>
                A business plan is a document that explains a business
                idea, goals, target market, operations and financial
                expectations.
                </p>

                <p>
                Planning helps entrepreneurs understand what they want
                to achieve and how they intend to achieve it.
                </p>
            `,

            quiz: [

                {
                    question: "What is a business plan?",
                    options: [
                        "A document describing a business and its goals",
                        "A computer program",
                        "A bank card",
                        "A website password"
                    ],
                    answer: 0
                },

                {
                    question: "What can a business plan describe?",
                    options: [
                        "Goals and target market",
                        "Only employee names",
                        "Only computer models",
                        "Only office furniture"
                    ],
                    answer: 0
                },

                {
                    question: "Why is business planning useful?",
                    options: [
                        "It provides direction",
                        "It removes goals",
                        "It prevents decisions",
                        "It eliminates customers"
                    ],
                    answer: 0
                },

                {
                    question: "Who can use a business plan?",
                    options: [
                        "Entrepreneurs",
                        "Only programmers",
                        "Only teachers",
                        "Only drivers"
                    ],
                    answer: 0
                },

                {
                    question: "A business plan can include financial:",
                    options: [
                        "Expectations",
                        "Passwords",
                        "Photographs",
                        "Computer repairs"
                    ],
                    answer: 0
                }

            ]
        },


        {
            id: 3,

            title: "Leadership and Teamwork",

            material: `
                <h3>Leadership</h3>

                <p>
                Leadership involves guiding and influencing people toward
                shared goals.
                </p>

                <p>
                Good leaders communicate clearly, listen to their teams,
                delegate responsibilities and encourage cooperation.
                </p>
            `,

            quiz: [

                {
                    question: "What does leadership involve?",
                    options: [
                        "Guiding people toward shared goals",
                        "Avoiding communication",
                        "Working without goals",
                        "Ignoring employees"
                    ],
                    answer: 0
                },

                {
                    question: "A good leader should communicate:",
                    options: [
                        "Clearly",
                        "Rarely",
                        "Secretly",
                        "Never"
                    ],
                    answer: 0
                },

                {
                    question: "What does delegation mean?",
                    options: [
                        "Assigning responsibilities to others",
                        "Doing nothing",
                        "Avoiding work",
                        "Closing a business"
                    ],
                    answer: 0
                },

                {
                    question: "Teamwork involves:",
                    options: [
                        "Cooperation",
                        "Isolation",
                        "Competition within every task",
                        "Ignoring colleagues"
                    ],
                    answer: 0
                },

                {
                    question: "Effective leaders should also:",
                    options: [
                        "Listen to their teams",
                        "Ignore feedback",
                        "Avoid decisions",
                        "Discourage cooperation"
                    ],
                    answer: 0
                }

            ]
        },


        {
            id: 4,

            title: "Customer Service",

            material: `
                <h3>Customer Service</h3>

                <p>
                Customer service is the support and assistance a business
                provides to its customers before, during and after a sale.
                </p>

                <p>
                Good customer service involves listening, responding
                respectfully and solving customer problems effectively.
                </p>
            `,

            quiz: [

                {
                    question: "What is customer service?",
                    options: [
                        "Supporting customers before, during and after a sale",
                        "Only advertising products",
                        "Only managing employees",
                        "Only recording expenses"
                    ],
                    answer: 0
                },

                {
                    question: "Good customer service requires:",
                    options: [
                        "Listening to customers",
                        "Ignoring complaints",
                        "Avoiding communication",
                        "Delaying every response"
                    ],
                    answer: 0
                },

                {
                    question: "A customer problem should be:",
                    options: [
                        "Handled effectively",
                        "Ignored",
                        "Hidden",
                        "Made worse"
                    ],
                    answer: 0
                },

                {
                    question: "Respectful communication can improve:",
                    options: [
                        "Customer relationships",
                        "Computer memory",
                        "Internet speed",
                        "Office electricity"
                    ],
                    answer: 0
                },

                {
                    question: "Customer service happens:",
                    options: [
                        "Before, during and after a sale",
                        "Only before a sale",
                        "Only after a year",
                        "Only when customers complain"
                    ],
                    answer: 0
                }

            ]
        },


        {
            id: 5,

            title: "Business Finance Basics",

            material: `
                <h3>Understanding Business Finance</h3>

                <p>
                Business finance involves managing the money needed to
                operate and grow a business.
                </p>

                <p>
                Businesses need to monitor income, expenses, profits,
                cash flow and budgets.
                </p>
            `,

            quiz: [

                {
                    question: "What does business finance involve?",
                    options: [
                        "Managing business money",
                        "Managing only employees",
                        "Designing logos",
                        "Writing advertisements"
                    ],
                    answer: 0
                },

                {
                    question: "Money received by a business is called:",
                    options: [
                        "Income",
                        "Expense",
                        "Debt only",
                        "Loss"
                    ],
                    answer: 0
                },

                {
                    question: "Money spent by a business is called:",
                    options: [
                        "Expense",
                        "Income",
                        "Profit",
                        "Revenue"
                    ],
                    answer: 0
                },

                {
                    question: "Profit is generally calculated as:",
                    options: [
                        "Income minus expenses",
                        "Expenses plus debt",
                        "Income plus expenses",
                        "Assets minus customers"
                    ],
                    answer: 0
                },

                {
                    question: "A budget helps a business:",
                    options: [
                        "Plan and control spending",
                        "Avoid all customers",
                        "Remove income",
                        "Stop planning"
                    ],
                    answer: 0
                }

            ]
        },


        {
            id: 6,

            title: "Business Growth Strategy",

            material: `
                <h3>Growing a Business</h3>

                <p>
                Business growth means increasing the size, revenue,
                customer base or market reach of a business.
                </p>

                <p>
                Businesses can grow by improving products, reaching new
                customers, entering new markets and providing excellent
                customer service.
                </p>
            `,

            quiz: [

                {
                    question: "What can business growth involve?",
                    options: [
                        "Increasing customers or revenue",
                        "Closing the business",
                        "Reducing all customers",
                        "Stopping sales"
                    ],
                    answer: 0
                },

                {
                    question: "One way a business can grow is by:",
                    options: [
                        "Reaching new customers",
                        "Ignoring customers",
                        "Reducing quality",
                        "Stopping marketing"
                    ],
                    answer: 0
                },

                {
                    question: "Improving products can help a business:",
                    options: [
                        "Attract and retain customers",
                        "Lose every customer",
                        "Stop production",
                        "Avoid competition completely"
                    ],
                    answer: 0
                },

                {
                    question: "Entering a new market can provide:",
                    options: [
                        "New business opportunities",
                        "No customers",
                        "Less visibility",
                        "No revenue"
                    ],
                    answer: 0
                },

                {
                    question: "Excellent customer service can support:",
                    options: [
                        "Customer retention",
                        "Customer loss",
                        "Poor reputation",
                        "Reduced trust"
                    ],
                    answer: 0
                }

            ]
        }

    ]
}

];