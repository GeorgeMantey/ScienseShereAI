
import { GoogleGenAI, Chat, Type, GenerateContentResponse } from "@google/genai";

const ai = new GoogleGenAI({apiKey: process.env.API_KEY});

// --- INTERNATIONALIZATION (i18n) ---

const translations = {
    en: {
        langName: "English",
        languageNameForAI: "English",
        header: { title: "ScienceSphere AI", subtitle: "An AI-Powered Toolkit for Science Educators and Learners" },
        suites: { teacher: "Teacher Suite", student: "Student Suite" },
        tabs: {
            // Teacher
            classroomHub: "Classroom Hub", 
            textbookGenerator: "Textbook Generator", 
            reportCardComments: "Report Card Comments", 
            rubricGenerator: "Rubric Generator", 
            lessonPlanner: "Lesson Planner", 
            questionGenerator: "Question Generator", 
            labReportAssistant: "Lab Report Assistant", 
            safetyProtocolGenerator: "Safety Protocols", 
            fieldTripPlanner: "Field Trip Planner", 
            newsletterGenerator: "Newsletter Generator", 
            hypothesisGenerator: "Hypothesis Generator", 
            experimentalDesignHelper: "Experimental Design", 
            experimentalErrorAnalysis: "Error Analysis", 
            // Student
            scienceInTheWild: "Science in the Wild", 
            fieldJournal: "Field Journal",
            examPrepCenter: "Exam Prep Center", 
            flashcardGenerator: "Flashcard Generator",
            conceptExplainer: "Concept Explainer", 
            formulaSolver: "Formula Solver", 
            practiceProblems: "Practice Arena", 
            threeDViewer: "3D Viewer", 
            interactiveTutor: "Interactive Tutor",
            dynamicLearningModule: "Dynamic Learning Module",
        },
        toolInfo: {
            // Teacher
            classroomHub: "The Classroom Hub is your command center. Add students to your roster, then assign them AI-generated content from other tools and track their work.",
            textbookGenerator: "Generate a complete, visually-rich textbook chapter on any science topic. The AI can create diagrams, callouts, and even suggest interactive 3D models.",
            reportCardComments: "Enter student performance data, and the AI will draft a thoughtful, constructive report card comment, saving you valuable time.",
            rubricGenerator: "Describe an assignment, and the AI will create a detailed, criteria-based rubric with multiple performance levels. This is great for clear and consistent grading.",
            lessonPlanner: "Outline your lesson objectives, and the AI will build a structured lesson plan, supporting models like 5E. It can suggest activities, materials, and differentiation strategies.",
            questionGenerator: "Need a quiz or worksheet? This tool generates various types of questions (Multiple Choice, Short Answer, etc.) on any topic, at your chosen difficulty level.",
            labReportAssistant: "Generate an A+ model lab report for any experiment. This is a perfect tool to show students what an exemplary report looks like, complete with data tables and analysis.",
            safetyProtocolGenerator: "Safety first! List the chemicals or equipment for a lab, and the AI will generate a comprehensive safety protocol sheet, including emergency procedures.",
            fieldTripPlanner: "Plan an educational field trip from start to finish. The AI will create an itinerary, suggest learning activities, and even draft checklists for teachers and students.",
            newsletterGenerator: "Keep parents informed by generating a professional and engaging class newsletter. Just provide the key updates, and the AI will format it beautifully.",
            hypothesisGenerator: "Guide students in forming strong, testable hypotheses. Input an observation, and the AI helps define variables and structure the 'If... then... because...' statement.",
            experimentalDesignHelper: "From a research question, the AI can map out a full experimental design, including a step-by-step procedure, materials list, and safety precautions.",
            experimentalErrorAnalysis: "Paste a student's lab report, and the AI will act as a teaching assistant, providing a grade, detailed feedback, and suggestions for improvement.",
            // Student
            scienceInTheWild: "Turn your world into a lab! Use your camera to take a picture of anything, and the AI will identify scientific concepts in the image and let you explore them.",
            fieldJournal: "This is your personal collection of discoveries. Anything you find in 'Science in the Wild' can be saved here to your journal for later review.",
            examPrepCenter: "Get ready for your next big test. This tool creates a personalized study dashboard, generates practice tests, and uses AI to identify your strengths and weaknesses.",
            flashcardGenerator: "Enter any science topic, and the AI will instantly create a deck of interactive, flippable flashcards to make studying more effective and fun.",
            conceptExplainer: "Struggling with a tough concept? Type it in, and the AI will provide a clear, easy-to-understand explanation. You can even ask for analogies or a quick quiz!",
            formulaSolver: "Stuck on a tricky physics or chemistry problem? The AI can provide a full step-by-step solution or guide you through it one hint at a time.",
            practiceProblems: "Hone your skills in the Practice Arena. The AI acts as your personal coach, giving you problems on any topic and providing instant feedback on your answers.",
            threeDViewer: "Visualize science in 3D! Ask for any molecule, cell, or scientific object, and the AI will generate an interactive 3D model you can rotate and explore.",
            dynamicLearningModule: "Want to learn about a new topic? The AI will build a complete, multi-part learning module for you, complete with text, diagrams, and quizzes.",
            interactiveTutor: "Your personal AI study buddy. Ask any science question, get help with homework problems, or request quick quizzes on any topic. The tutor is designed to guide you, not just give you the answer.",
        },
        placeholders: {
            studentName: "e.g., Marie Curie",
            chapterTopic: "e.g., Photosynthesis",
            curriculumGoals: "e.g., NGSS-LS1-1",
            studentPerformance: "e.g., 'Improved from a C to a B+ in lab work. Excels at conceptual understanding but needs to be more precise in data recording. Works well in groups.'",
            taskDescription: "e.g., 'A group project to design and build a simple circuit to power a light bulb. Students must submit a circuit diagram and a report on their findings.'",
            questionTopic: "e.g., The Periodic Table, Newtonian Physics",
            lessonTopic: "e.g., 'Students will be able to identify the main parts of a plant cell.'",
            differentiationSupport: "e.g., 'Provide sentence starters for ELL students', 'Include challenge questions about cellular respiration'",
            materials: "e.g., 'Access to microscopes, slides, leaves, iodine solution'",
            labExperimentTopic: "e.g., 'Investigating the effect of temperature on enzyme activity.'",
            labData: "e.g., 'Trial 1: 10°C, 5 mm/min. Trial 2: 20°C, 12 mm/min. Trial 3: 30°C, 25 mm/min...'",
            specificHazards: "e.g., Bunsen burners, hydrochloric acid, dissection scalpels",
            tripLocation: "e.g., Local nature preserve, science museum",
            tripLearningGoals: "e.g., 'Identify three types of native trees', 'Understand the principles of flight'",
            className: "e.g., Ms. Davison's Grade 8 Science",
            upcomingTopics: "e.g., 'Introduction to Ecology, Food Webs'",
            studentAchievements: "e.g., 'The class did a fantastic job on their cell models this week! Many students accurately represented the organelles.'",
            hypothesisObservation: "e.g., 'I noticed that plants in the sunny window seem to grow faster than plants in the shady corner.'",
            hypothesisIV: "e.g., 'The amount of light a plant receives'",
            hypothesisDV: "e.g., 'The height the plant grows'",
            designQuestion: "e.g., 'Which brand of paper towel is the most absorbent?'",
            errorProblemPaste: "Paste the original experiment description or goal here.",
            studentWorkPaste: "Paste the student's full lab report, including their procedure, data, and conclusion.",
            rubric: "e.g., 'Hypothesis must be testable (10pts), Procedure must be detailed enough to replicate (20pts)...'",
            conceptTopic: "e.g., General Relativity",
            solverProblem: "e.g., 'Calculate the net force on an object with mass 10kg accelerating at 2m/s²'",
            practiceTopic: "e.g., Balancing Chemical Equations",
            viewerPrompt: "e.g., 'A 3D Molecule of water'",
            studyGoal: "e.g., 'Ace my upcoming biology final'",
            tutorChat: "Type your science question...",
            wildChat: "Ask a follow-up question...",
            viewerChat: "Ask a follow-up question about the model...",
            examConcept: "e.g., Natural Selection",
            examWeakTopics: "e.g., 'Electromagnetism, Genetics'",
            practiceAnswer: "e.g., 'The balanced equation is 2H₂ + O₂ -> 2H₂O'",
            dynamicModuleTopic: "e.g., The Human Circulatory System",
            flashcardTopic: "e.g., The Solar System",
            numFlashcards: "e.g., 10",
            helpChat: "Ask a question about this tool...",
        },
        labels: {
            gradeLevel: "Grade Level:",
            curriculum: "Curriculum/Country:",
            curriculumGoals: "Specific Curriculum Goals/Codes (Optional):",
            chapterTopic: "Chapter Topic:",
            studentName: "Student's Name:",
            studentPerformance: "Student Performance Data:",
            taskDescription: "Lab/Project Description:",
            topic: "Topic / Content Area:",
            numQuestions: "Number of Questions:",
            questionTypes: "Question Types:",
            difficultyLevel: "Difficulty Level:",
            bloomsLevel: "Bloom's Taxonomy Level:",
            lessonTopic: "Lesson Topic / Primary Objective(s):",
            lessonStructure: "Lesson Structure:",
            materials: "Available Materials (Optional):",
            timeAllotment: "Time Allotment (in minutes):",
            differentiationSupport: "Specific Student Needs (Optional):",
            className: "Class / Teacher Name:",
            upcomingTopics: "Upcoming Topics:",
            studentAchievements: "Student Achievements (General):",
            observation: "Initial Observation:",
            independentVariable: "What I Will Change (Independent Variable):",
            dependentVariable: "What I Will Measure (Dependent Variable):",
            researchQuestion: "Research Question or Goal:",
            originalProblem: "Original Problem/Question:",
            studentWork: "Student's Incorrect Work/Report:",
            rubric: "Grading Rubric / Key Criteria (Optional):",
            labExperimentTopic: "Experiment Topic:",
            labHypothesis: "Hypothesis (Optional):",
            labData: "Raw Data (Optional):",
            specificHazards: "Specific Materials, Hazards, or Equipment:",
            experienceLevel: "Student Experience Level:",
            location: "Location (e.g., Museum, Park):",
            learningGoals: "Learning Goals:",
            conceptTopic: "What science concept do you want to understand?",
            solverProblem: "Enter your science formula or problem:",
            practiceTopic: "What science topic do you want to practice?",
            practiceDifficulty: "Select a difficulty level:",
            viewerPrompt: "What molecule or object do you want to see?",
            studyGoal: "What is your primary study goal?",
            examSelect: "Select Your Exam:",
            hubAddNewStudent: "Add New Student to Roster:",
            practiceAnswer: "Your Answer:",
            dynamicModuleTopic: "What topic do you want to learn about?",
            readingLevel: "Reading Level:",
            flashcardTopic: "What topic do you want flashcards for?",
            numFlashcards: "Number of Cards:",
        },
        questionTypes: {
            multipleChoice: "Multiple Choice",
            trueFalse: "True/False",
            shortAnswer: "Short Answer",
            fillInTheBlank: "Fill-in-the-Blank",
            essay: "Essay Question"
        },
        buttons: {
            generate: "Generate",
            generateChapter: "Generate Chapter",
            generateComment: "Generate Comment",
            generateRubric: "Generate Rubric",
            generateLabReport: "Generate Model Report",
            generateQuestions: "Generate Questions",
            generateLessonPlan: "Generate Lesson Plan",
            generateProtocols: "Generate Protocols",
            generatePlan: "Generate Plan",
            generateNewsletter: "Generate Newsletter",
            generateHypothesis: "Generate Hypothesis",
            getHelp: "Get Help",
            analyzeData: "Analyze Data/Error",
            explainConcept: "Explain Concept",
            showSolution: "Solve Problem",
            startPractice: "Start Practice Session",
            visualize: "Visualize",
            createMyPlan: "Create My Plan",
            send: "Send",
            useCamera: "Use Camera",
            uploadImage: "Upload Image",
            capture: "Capture",
            cancel: "Cancel",
            startOver: "Start Over",
            addStudent: "Add Student",
            listen: "Listen",
            stop: "Stop",
            addToJournal: "Add to Journal",
            requestAnalogy: "Explain with an Analogy",
            requestQuiz: "Test My Understanding",
            hideLabels: "Hide Labels",
            showLabels: "Show Labels",
            resetView: "Reset View",
            nextQuestion: "Next Question →",
            buildModule: "Build Learning Module",
            backToViewer: "Back to Viewer",
            testUnderstanding: "Test My Understanding",
            showFullSolution: "Show Full Solution",
            guideMe: "Guide Me Step-by-Step",
            nextStep: "Next Step",
            practiceAnother: "Practice Another Problem",
            viewJournal: "View Journal",
            backToWild: "Back to Main",
            startTargeted: "Start Targeted Quiz",
            startFull: "Start Full Practice Test",
            reviewAnswers: "Review Answers",
            backToDashboard: "Back to Dashboard",
            close: "Close",
            backTo3D: "Back to 3D View",
            generateFlashcards: "Generate Flashcards",
            assignToStudents: "✔️ Assign to Roster",
            assign: "Assign",
            backToRoster: "← Back to Roster",
            help: "Help",
        },
        outputPlaceholders: {
            default: { title: "Your AI Assistant is Ready", p1: "Fill out the form on the left to get started.", p2: "Your generated content will appear here in vibrant, organized cards." },
            classroomHub: { title: "Welcome to the Classroom Hub", p1: "Add students to your roster to begin.", p2: "You'll be able to manage assignments and track progress here." },
            textbookGenerator: { title: "Your AI-Generated Science Textbook Chapter", p1: "Fill out the form to generate a full chapter, complete with explanations, diagrams, and review questions.", p2: "Your result, including clear scientific explanations, will be displayed here in vibrant, organized cards." },
            scienceInTheWild: { title: "Discover Science in Your World", p1: "Use your camera or upload a photo of any object, plant, or animal.", p2: "The AI will identify scientific concepts right in your image, turning the world into your laboratory." },
            fieldJournal: { title: "Your Field Journal", p1: "Your personal collection of discoveries from 'Science in the Wild'.", p2: "Entries you save will appear here. Click an entry to review your findings." },
            examPrepCenter: { title: "Personalized Exam Prep Center", p1: "Select your exam from the list on the left.", p2: "This dashboard will track your progress, identify your strengths and weaknesses, and recommend what to study next." },
            flashcardGenerator: { title: "AI-Powered Flashcard Generator", p1: "Enter any science topic to instantly create a set of interactive, flippable flashcards.", p2: "Studying just got a lot more dynamic. Your cards will appear here." },
            conceptExplainer: { title: "Your AI-Powered Concept Explainer", p1: "What science concept do you want to understand? Enter any topic from quantum physics to cellular biology.", p2: "A clear, concise explanation will appear here, with options for analogies and quizzes." },
            formulaSolver: { title: "Your AI-Powered Problem-Solving Assistant", p1: "Stuck on a problem? Enter it here.", p2: "The AI will deconstruct the problem, identify the core principles, and guide you through the solution step-by-step." },
            practiceProblems: { title: "Your Adaptive Practice Arena", p1: "Choose a topic and difficulty level to start a personalized practice session.", p2: "The AI will act as your coach, giving you one problem at a time and providing instant feedback." },
            interactiveTutor: { title: "Your Personal AI Science Tutor", p1: "Ask any science question, from simple definitions to complex 'what if' scenarios.", p2: "Start a conversation by typing in the box below." },
            threeDViewer: { title: "Your Interactive 3D Viewer", p1: "What do you want to see? Enter a molecule, a cell, an organ, or a scientific process.", p2: "A beautiful, interactive 3D model will be generated on the left, with detailed information appearing here on the right." },
            dynamicLearningModule: { title: "Your Dynamic Learning Module Builder", p1: "What do you want to learn about today? Enter any science topic.", p2: "The AI will build a complete, interactive learning module for you, complete with explanations, embedded 3D models, and quizzes." },
        },
        // ... (Other keys)
    }
};

// --- APPLICATION STATE ---

let state = {
    currentLanguage: 'en',
    activeSuite: 'teacher', // 'teacher' or 'student'
    activeTabs: {
        teacher: 'classroomHub',
        student: 'scienceInTheWild'
    },
    teacherSuiteState: {
        classroomHubState: { 
            roster: [], 
            loading: false, error: null,
            selectedStudentId: null,
            isAssignModalOpen: false,
            assignmentContent: null,
            assignmentMeta: null,
        },
        textbookGeneratorState: { loading: false, output: null, error: null },
        reportCardCommentsState: { loading: false, output: null, error: null },
        rubricGeneratorState: { loading: false, output: null, error: null },
        lessonPlannerState: { loading: false, output: null, error: null },
        questionGeneratorState: { loading: false, output: null, error: null },
        labReportAssistantState: { loading: false, output: null, error: null },
        safetyProtocolGeneratorState: { loading: false, output: null, error: null },
        fieldTripPlannerState: { loading: false, output: null, error: null },
        newsletterGeneratorState: { loading: false, output: null, error: null },
        hypothesisGeneratorState: { loading: false, output: null, error: null },
        experimentalDesignHelperState: { loading: false, output: null, error: null },
        experimentalErrorAnalysisState: { loading: false, output: null, error: null },
    },
    studentSuiteState: {
        scienceInTheWildState: {
            uiState: 'initial', // 'initial', 'camera', 'analyzing', 'result', 'chatting'
            stream: null,
            imageData: null,
            analysisResult: null,
            activeHotspot: null,
            chat: null,
            messages: [],
            loading: false,
            error: null,
        },
        fieldJournalState: {
            entries: [], 
            isModalOpen: false,
            selectedEntry: null
        },
        examPrepCenterState: {
            exams: {}, // To be loaded
            selectedExam: null, 
            uiState: 'initial', // 'initial', 'test', 'results'
            activeTest: [],
            currentQuestionIndex: 0,
            userAnswers: [],
            testScore: 0,
            history: {}, 
            strengths: [], 
            weaknesses: [], 
            loading: false,
            error: null,
        },
        flashcardGeneratorState: { loading: false, error: null, output: null },
        conceptExplainerState: {
            loading: false, error: null,
            topic: null,
            gradeLevel: 'Middle School',
            mainExplanation: null,
            analogy: null,
            quiz: null,
            loadingAnalogy: false,
            loadingQuiz: false
        },
        formulaSolverState: {
            loading: false, error: null,
            uiState: 'initial', // 'initial', 'result', 'solution', 'guided', 'practice'
            problem: null,
            deconstruction: null,
            fullSolution: null,
            guidedSteps: [],
            currentStep: 0,
            practiceProblem: null,
            loadingPractice: false,
        },
        practiceProblemsState: {
            uiState: 'initial', // 'initial', 'active'
            loading: false, error: null,
            chat: null,
            messages: [], 
            isAwaitingNext: false,
        },
        threeDViewerState: {
            loading: false, 
            error: null,
            sceneHtml: null,
            infoHtml: null,
            scenes: {}, 
            currentModelType: 'ball_and_stick',
            chat: null,
            messages: [],
            uiState: 'info', 
            quizHtml: null,
            prompt: null,
        },
        interactiveTutorState: {
            loading: false,
            error: null,
            chat: null,
            messages: [],
        },
        dynamicLearningModuleState: { loading: false, output: null, error: null },
    },
    helpModalState: {
        isOpen: false,
        toolKey: null,
        chat: null,
        messages: [],
        loading: false,
        error: null,
    },
    scientificToolbarState: {
        isVisible: false,
        activeTextarea: null,
        activeTab: 'physics'
    },
    ttsState: {
        speaking: false,
        element: null
    }
};

// --- STATE MANAGEMENT ---

function setState(newState) {
    const oldState = JSON.parse(JSON.stringify(state));
    state = { ...state, ...newState };
    renderApp(oldState);
}

function t(key, replacements = {}) {
    const keys = key.split('.');
    let result = translations[state.currentLanguage];
    for (const k of keys) {
        result = result ? result[k] : undefined;
    }
    if (typeof result !== 'string') {
        console.warn(`Translation key not found or not a string: ${key}`);
        return key;
    }
    for (const placeholder in replacements) {
        result = result.replace(new RegExp(`{{${placeholder}}}`, 'g'), replacements[placeholder]);
    }
    return result;
}
function getTranslationObject(key) {
    const keys = key.split('.');
    let result = translations[state.currentLanguage];
    for (const k of keys) {
        result = result ? result[k] : undefined;
    }
    return result;
}


// --- API & CORE LOGIC ---

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Function to handle generic form submissions for simple tools
async function handleGenericSubmit(event, stateKey, promptGenerator) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const suiteState = state.teacherSuiteState;

    setState({
        teacherSuiteState: {
            ...suiteState,
            [stateKey]: { ...suiteState[stateKey], loading: true, error: null, output: null },
        }
    });

    try {
        const values = getFormValues(form);
        const prompt = promptGenerator(values);
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: { responseMimeType: "application/json" }
        });
        const outputData = JSON.parse(response.text);

        setState({
            teacherSuiteState: {
                ...suiteState,
                [stateKey]: { ...suiteState[stateKey], loading: false, output: outputData },
            }
        });
    } catch (error) {
        console.error("API Error:", error);
        setState({
            teacherSuiteState: {
                ...suiteState,
                [stateKey]: { ...suiteState[stateKey], loading: false, error: error.message },
            }
        });
    }
}


function renderMultiCardOutput(container, data, placeholderKey, toolName = null) {
    if (!data || (!data.output && !data.loading && !data.error && !data.roster && !data.mainExplanation && !data.deconstruction && !data.messages?.length && !data.selectedExam && !data.selectedStudentId)) {
        const placeholder = getTranslationObject(placeholderKey) || getTranslationObject('outputPlaceholders.default');
        if (placeholder) {
             container.innerHTML = `
                <div class="placeholder">
                    <span class="placeholder-icon">✨</span>
                    <h2>${placeholder.title}</h2>
                    <p>${placeholder.p1}</p>
                    <p>${placeholder.p2}</p>
                </div>
            `;
        } else {
             container.innerHTML = `<div class="placeholder"><h2>Loading...</h2></div>`;
        }
        return;
    }

    if (data.error) {
        container.innerHTML = `<div class="error-card">${data.error}</div>`;
        return;
    }

    if (data.loading && !data.mainExplanation) { // Don't show main loader if sub-content is loading
        container.innerHTML = '<div class="loader"></div>';
        return;
    }

    let contentHtml = '';
    if (data.output && data.output.cards) {
         contentHtml = data.output.cards.map((card, index) => {
            const colors = ['blue', 'teal', 'green', 'orange', 'purple', 'pink'];
            const color = colors[index % colors.length];
            let content = card.content.replace(/\[Diagram: (.*?)\]/g, '<div class="diagram-placeholder">🖼️ Diagram: $1</div>');
            content = content.replace(/\[Activity: (.*?)\]/g, `<div class="content-card green"><h3>Activity</h3><p>$1</p></div>`);
            return `
                <div class="content-card ${color}">
                    <h3>${card.title}</h3>
                    <div class="card-content">${content}</div>
                </div>
            `;
        }).join('');
    } else if (data.output && data.output.content) {
         contentHtml = `
            <div class="content-card blue">
                <div class="card-content">${data.output.content}</div>
            </div>
         `;
    }

    if(contentHtml) {
        let footerHtml = '';
        const roster = state.teacherSuiteState.classroomHubState.roster;
        if (toolName && data.output && roster && roster.length > 0) {
            footerHtml = `
                <div class="output-footer-actions">
                    <button data-action="open-assign-modal" data-tool="${toolName}">
                        ${t('buttons.assignToStudents')}
                    </button>
                </div>
            `;
        }
        container.innerHTML = processTextbookHtml(contentHtml) + footerHtml;
    } else if (!data.output) {
        // Fallback for states that don't use the 'output' key but are not empty
        // This is handled by specific render functions now
    } else {
         // Fallback for empty or unrecognized output, but not an error/loading state
        const placeholder = getTranslationObject(placeholderKey) || getTranslationObject('outputPlaceholders.default');
        if (placeholder) {
             container.innerHTML = `
                <div class="placeholder">
                    <span class="placeholder-icon">✨</span>
                    <h2>${placeholder.title}</h2>
                    <p>${placeholder.p1}</p>
                    <p>${placeholder.p2}</p>
                </div>
            `;
        }
    }
}

function getFormValues(form: HTMLFormElement): { [key: string]: any } {
    const formData = new FormData(form);
    const values: { [key: string]: any } = {};
    formData.forEach((value, key) => {
        // If the key already exists, it means we have multiple values (like checkboxes)
        if (values.hasOwnProperty(key)) {
            // If it's not already an array, make it one
            if (!Array.isArray(values[key])) {
                values[key] = [values[key]];
            }
            values[key].push(value);
        } else {
            values[key] = value;
        }
    });
    return values;
}

// --- HELP MODAL SYSTEM ---

function handleOpenHelpModal(toolKey) {
    if (!toolKey) return;
    const toolName = t(`tabs.${toolKey}`);
    const toolInfo = t(`toolInfo.${toolKey}`);

    const systemInstruction = `You are a helpful and friendly assistant for the "ScienceSphere AI" web application. The user is currently on the "${toolName}" tool. Your primary goal is to explain how this specific tool works and answer any questions they have about it. Keep your answers concise, clear, and encouraging.`;

    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: { systemInstruction }
    });
    
    const initialMessage = {
        role: 'ai',
        content: toolInfo,
    };

    setState({
        helpModalState: {
            ...state.helpModalState,
            isOpen: true,
            toolKey,
            chat,
            messages: [initialMessage],
            loading: false,
            error: null,
        }
    });
}

function handleCloseHelpModal() {
    setState({
        helpModalState: {
            isOpen: false,
            toolKey: null,
            chat: null,
            messages: [],
            loading: false,
            error: null,
        }
    });
}

async function handleHelpChatSubmit(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const input = form.querySelector('input[name="helpChat"]') as HTMLInputElement;
    const message = input.value.trim();
    if (!message) return;

    const { chat, messages } = state.helpModalState;
    const newMessages = [...messages, { role: 'user', content: message }];
    input.value = '';

    setState({
        helpModalState: {
            ...state.helpModalState,
            messages: newMessages,
            loading: true
        }
    });

    try {
        const response = await chat.sendMessage({ message });
        const aiMessage = { role: 'ai', content: response.text };
        const updatedMessages = [...newMessages, aiMessage];
        setState({
            helpModalState: {
                ...state.helpModalState,
                messages: updatedMessages,
                loading: false
            }
        });
    } catch (error) {
        console.error("Help Chat Error:", error);
        const errorMessage = { role: 'ai', content: "Sorry, I encountered an error. Please try asking again." };
        const errorMessages = [...newMessages, errorMessage];
        setState({
            helpModalState: {
                ...state.helpModalState,
                messages: errorMessages,
                loading: false,
                error: error.message
            }
        });
    }
}


// --- TEACHER SUITE ---

// Classroom Hub
function handleAddStudent(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const input = form.querySelector('[name="studentName"]') as HTMLInputElement;
    const name = input.value.trim();
    if (!name) return;

    const newStudent = { id: generateId(), name: name, assignments: [] };
    const newRoster = [...state.teacherSuiteState.classroomHubState.roster, newStudent];
    
    setState({
        teacherSuiteState: {
            ...state.teacherSuiteState,
            classroomHubState: { ...state.teacherSuiteState.classroomHubState, roster: newRoster }
        }
    });
    input.value = '';
}

function handleSelectStudent(studentId) {
    setState({
        teacherSuiteState: {
            ...state.teacherSuiteState,
            classroomHubState: { ...state.teacherSuiteState.classroomHubState, selectedStudentId: studentId }
        }
    });
}

function handleBackToRoster() {
     setState({
        teacherSuiteState: {
            ...state.teacherSuiteState,
            classroomHubState: { ...state.teacherSuiteState.classroomHubState, selectedStudentId: null }
        }
    });
}

function handleOpenAssignModal(tool) {
    const toolState = state.teacherSuiteState[`${tool}State`];
    if (!toolState || !toolState.output) {
        console.error("No content to assign for tool:", tool);
        return;
    }

    const content = toolState.output;
    let title = "Generated Content";
    if (content.cards && content.cards.length > 0) {
        title = content.cards[0].title;
    } else if (content.title) {
        title = content.title;
    }

     setState({
        teacherSuiteState: {
            ...state.teacherSuiteState,
            classroomHubState: {
                ...state.teacherSuiteState.classroomHubState,
                isAssignModalOpen: true,
                assignmentContent: content,
                assignmentMeta: { title, tool }
            }
        }
    });
}

function handleCloseAssignModal() {
     setState({
        teacherSuiteState: {
            ...state.teacherSuiteState,
            classroomHubState: {
                ...state.teacherSuiteState.classroomHubState,
                isAssignModalOpen: false,
                assignmentContent: null,
                assignmentMeta: null
            }
        }
    });
}

function handleAssignSubmit(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);
    const selectedStudentIds = formData.getAll('studentIds');

    if (selectedStudentIds.length === 0) {
        handleCloseAssignModal();
        return;
    }

    const { assignmentContent, assignmentMeta, roster } = state.teacherSuiteState.classroomHubState;
    const newAssignment = {
        id: generateId(),
        assignedDate: new Date().toISOString(),
        tool: assignmentMeta.tool,
        title: assignmentMeta.title,
        content: assignmentContent,
        status: 'Assigned'
    };
    
    const newRoster = roster.map(student => {
        if (selectedStudentIds.includes(student.id)) {
            return {
                ...student,
                assignments: [newAssignment, ...student.assignments]
            };
        }
        return student;
    });

    setState({
        teacherSuiteState: {
            ...state.teacherSuiteState,
            classroomHubState: {
                ...state.teacherSuiteState.classroomHubState,
                roster: newRoster,
            }
        }
    });
    
    handleCloseAssignModal();
}


// Textbook Generator - ENHANCED
async function handleTextbookSubmit(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const values = getFormValues(form);

    setState({ 
        teacherSuiteState: { 
            ...state.teacherSuiteState, 
            textbookGeneratorState: { ...state.teacherSuiteState.textbookGeneratorState, loading: true, error: null, output: null },
        }
    });

    const curriculumInfo = values.curriculum === 'None' ? 'General scientific principles.' : `The content must be aligned with the "${values.curriculum}" curriculum standard. Specifically, address these goals if provided: ${values.goals || 'N/A'}.`;

    const textPrompt = `Generate a comprehensive, engaging textbook chapter about "${values.topic}" for a ${values.gradeLevel} science class. ${curriculumInfo}

CRITICAL INSTRUCTIONS:
1.  The entire output MUST be a single JSON object.
2.  The JSON object must have a key "chapter", which is an object containing "title" and "content" (an array of block objects).
3.  Each block object in the "content" array must have a "type" key and other keys depending on the type.
4.  Possible types are: "core_concept", "diagram", "callout", "3d_model_prompt", "questions", "activity", "inline_short_answer", "inline_true_false", "inline_matching".
5.  "core_concept": Must have a "text" key with HTML content.
6.  "diagram": Must have a "prompt" key with a detailed, specific prompt for an image generation AI (e.g., "A scientific diagram of a plant cell with labels for the nucleus, mitochondria, and chloroplasts.") and a "caption" key.
7.  "callout": Must have a "subtype" ("did_you_know" or "scientist_spotlight"), a "title", and "text" (HTML).
8.  "3d_model_prompt": Must have a "text" (the button label, e.g., "View Molecule in 3D") and a "prompt" (what to send to the 3D viewer, e.g., "H2O molecule").
9.  "questions": (The section at the end of the chapter). Must have a "title" (string, e.g., "Check Your Understanding") and a "questions_list" (array of objects). Each object must have "question_text" (string), "answer" (string), and optionally "options" (array of strings for multiple choice).
10. "activity": (The section at the end of the chapter). Must have a "title" (string), "materials" (array of strings), and "procedure" (array of strings for the steps).
11. "inline_short_answer": Must have a "question_text" (string) and an "answer" (string).
12. "inline_true_false": Must have a "statement" (string), a boolean "is_true", and a detailed "explanation" (string).
13. "inline_matching": Must have a "title" (string), an array of "terms" (strings), and a corresponding array of "definitions" (strings). The definitions array must be parallel to the terms array.
14. Include at least ONE "diagram" and ONE "callout" where pedagogically useful.
15. CRITICAL: Intersperse the flow of "core_concept" blocks with at least TWO different interactive inline blocks ("inline_short_answer", "inline_true_false", or "inline_matching") to keep the student engaged.
16. CRITICAL: At the very end of the chapter content, ALWAYS include one "questions" block and one "activity" block.
`;
    
    try {
        // Stage 1: Generate Text and Diagram Prompts
        const textResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: textPrompt,
            config: { responseMimeType: "application/json" }
        });
        const chapterData = JSON.parse(textResponse.text);

        // Add loading state for images to the data structure
        chapterData.chapter.content.forEach(block => {
            if (block.type === 'diagram') {
                block.loading = true;
                block.base64Image = null;
            }
        });

        // Set initial state with text content and image placeholders
        setState({ 
            teacherSuiteState: {
                ...state.teacherSuiteState,
                textbookGeneratorState: { 
                    ...state.teacherSuiteState.textbookGeneratorState, 
                    loading: false, 
                    output: chapterData.chapter 
                },
            }
        });

        // Stage 2: Asynchronously generate images
        chapterData.chapter.content.forEach(async (block, index) => {
            if (block.type === 'diagram') {
                try {
                    const imageResponse = await ai.models.generateImages({
                        model: 'imagen-3.0-generate-002',
                        prompt: block.prompt,
                        config: { numberOfImages: 1, outputMimeType: 'image/jpeg' }
                    });

                    const base64ImageBytes = imageResponse.generatedImages[0].image.imageBytes;
                    const imageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;

                    // Update the specific block with the generated image
                    const currentState = state.teacherSuiteState.textbookGeneratorState;
                    const newContent = [...currentState.output.content];
                    newContent[index] = { ...newContent[index], base64Image: imageUrl, loading: false };
                    
                    setState({
                         teacherSuiteState: {
                            ...state.teacherSuiteState,
                            textbookGeneratorState: {
                                ...currentState,
                                output: { ...currentState.output, content: newContent }
                            }
                        }
                    });

                } catch (imgError) {
                    console.error(`Image generation failed for prompt: "${block.prompt}"`, imgError);
                    // Update state to show error for this specific image
                    const currentState = state.teacherSuiteState.textbookGeneratorState;
                    const newContent = [...currentState.output.content];
                    newContent[index] = { ...newContent[index], error: 'Image failed to load.', loading: false };
                     setState({
                         teacherSuiteState: {
                            ...state.teacherSuiteState,
                            textbookGeneratorState: {
                                ...currentState,
                                output: { ...currentState.output, content: newContent }
                            }
                        }
                    });
                }
            }
        });

    } catch (error) {
        console.error("Textbook Generator API Error:", error);
        setState({ 
            teacherSuiteState: {
                ...state.teacherSuiteState,
                textbookGeneratorState: { ...state.teacherSuiteState.textbookGeneratorState, loading: false, error: error.message },
            }
        });
    }
}


// Rubric Generator - Enhanced Handler
async function handleRubricSubmit(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const stateKey = 'rubricGeneratorState';

    setState({
        teacherSuiteState: {
            ...state.teacherSuiteState,
            [stateKey]: { ...state.teacherSuiteState[stateKey], loading: true, error: null, output: null },
        }
    });

    try {
        const values = getFormValues(form);
        const prompt = `
Act as an experienced educator creating a detailed, criteria-based rubric.

**Rubric Details:**
- **Task/Assignment:** ${values.taskDescription}
- **Grade Level:** ${values.gradeLevel}
- **Number of Performance Levels:** ${values.levels}

**CRITICAL INSTRUCTIONS:**
1.  The entire output MUST be a single, valid JSON object.
2.  The JSON object must adhere to this exact schema:
    {
      "title": "string", // A title for the rubric, e.g., "Rubric for Circuit Design Project"
      "performanceLevels": ["string"], // An array of names for the levels, e.g., ["Beginning", "Developing", "Proficient", "Exemplary"]
      "criteria": [
        {
          "name": "string", // The name of the criterion, e.g., "Clarity of Hypothesis"
          "weight": "number", // Optional weight/points for this criterion.
          "descriptors": ["string"] // An array of strings, where EACH string describes the performance for the corresponding level in 'performanceLevels'. The array length must match 'performanceLevels'.
        }
      ]
    }
3.  Generate at least 4 relevant criteria for the task.
4.  The descriptors for each level must be clear, specific, and observable.
5.  The number of 'performanceLevels' and the length of each 'descriptors' array MUST be exactly ${values.levels}.
6.  The language used must be appropriate for the specified grade level.
`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: { responseMimeType: "application/json" }
        });
        
        const outputData = JSON.parse(response.text);

        setState({
            teacherSuiteState: {
                ...state.teacherSuiteState,
                [stateKey]: { ...state.teacherSuiteState[stateKey], loading: false, output: outputData },
            }
        });
    } catch (error) {
        console.error("Rubric Generator API Error:", error);
        setState({
            teacherSuiteState: {
                ...state.teacherSuiteState,
                [stateKey]: { ...state.teacherSuiteState[stateKey], loading: false, error: `Failed to generate rubric. Details: ${error.message}` },
            }
        });
    }
}

// Lesson Planner - Enhanced Handler
async function handleLessonPlanSubmit(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const stateKey = 'lessonPlannerState';

    setState({
        teacherSuiteState: {
            ...state.teacherSuiteState,
            [stateKey]: { ...state.teacherSuiteState[stateKey], loading: true, error: null, output: null },
        }
    });

    try {
        const values = getFormValues(form);
        const prompt = `
Act as an expert science curriculum designer. Create a detailed lesson plan based on the following specifications.

**Lesson Specifications:**
- **Primary Learning Objective(s):** ${values.lessonTopic}
- **Grade Level:** ${values.gradeLevel}
- **Total Time Allotment:** ${values.timeAllotment} minutes
- **Lesson Structure:** ${values.lessonStructure}
- **Available Materials:** ${values.materials || 'Standard classroom supplies.'}
- **Specific Student Needs:** ${values.differentiationSupport || 'None specified.'}

**CRITICAL INSTRUCTIONS:**
1.  The entire output MUST be a single, valid JSON object.
2.  The JSON object must adhere to this exact schema:
    {
      "title": "string", // A creative and engaging title for the lesson.
      "subject": "string", // e.g., "Biology", "Chemistry", "Physics", "Earth Science"
      "gradeLevel": "string",
      "timeAllotment": "number", // The total time from the input.
      "learningObjectives": ["string"], // An array of clear, measurable objectives derived from the input.
      "materials": ["string"], // A list of all necessary materials.
      "lessonSequence": [
        {
          "phase": "string", // The name of the phase (e.g., "Engage", "Explore", "Explain", "Elaborate", "Evaluate").
          "activity": "string", // A detailed, engaging description of the activity for this phase. Use HTML for formatting like lists or bold text.
          "time": "number" // The estimated time in minutes for this specific phase.
        }
      ],
      "differentiation": {
        "support": "string", // HTML-formatted strategies for students who need extra help.
        "challenge": "string" // HTML-formatted extension activities for advanced students.
      },
      "assessment": {
        "formative": "string", // How to check for understanding during the lesson.
        "summative": "string" // How to evaluate learning at the end of the lesson.
      }
    }
3.  Follow the requested lesson structure (${values.lessonStructure}). If it's the 5E Model, the "phase" keys in "lessonSequence" must be "Engage", "Explore", "Explain", "Elaborate", and "Evaluate".
4.  Ensure the sum of the "time" in "lessonSequence" roughly equals the total "timeAllotment".
5.  The content must be scientifically accurate, engaging, and appropriate for the specified grade level.
`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: { responseMimeType: "application/json" }
        });
        
        const outputData = JSON.parse(response.text);

        setState({
            teacherSuiteState: {
                ...state.teacherSuiteState,
                [stateKey]: { ...state.teacherSuiteState[stateKey], loading: false, output: outputData },
            }
        });
    } catch (error) {
        console.error("Lesson Plan API Error:", error);
        setState({
            teacherSuiteState: {
                ...state.teacherSuiteState,
                [stateKey]: { ...state.teacherSuiteState[stateKey], loading: false, error: `Failed to generate lesson plan. Details: ${error.message}` },
            }
        });
    }
}

// Question Generator - Enhanced Handler
async function handleQuestionGeneratorSubmit(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const stateKey = 'questionGeneratorState';

    setState({
        teacherSuiteState: {
            ...state.teacherSuiteState,
            [stateKey]: { ...state.teacherSuiteState[stateKey], loading: true, error: null, output: null },
        }
    });

    try {
        const values = getFormValues(form);
        const selectedTypes = values.questionTypes || [];
        
        const prompt = `
You are an expert in science pedagogy. Generate a set of high-quality questions for a science class.

**Request Details:**
- **Topic:** "${values.topic}"
- **Number of Questions:** ${values.numQuestions}
- **Desired Question Types:** ${selectedTypes.length > 0 ? selectedTypes.join(', ') : 'A balanced mix of multiple choice and short answer.'}
- **Difficulty Level:** ${values.difficultyLevel}
- **Bloom's Taxonomy Level:** ${values.bloomsLevel}

**CRITICAL INSTRUCTIONS:**
1.  The entire output MUST be a single JSON object.
2.  The root of the object must be a key "questions", which is an array.
3.  Each object in the "questions" array must include:
    - "type": (string) The type of question (e.g., "Multiple Choice", "True/False", "Short Answer").
    - "question": (string) The question text.
    - "answer": (string) The correct answer. For multiple choice, this is the full text of the correct option.
    - "explanation": (string) A brief explanation of why the answer is correct.
4.  For "Multiple Choice" questions, you MUST also include:
    - "options": (array of strings) A list of all possible choices, including the correct one.
5.  Ensure the content is accurate and scientifically sound.

**Example "Multiple Choice" structure:**
{
  "type": "Multiple Choice",
  "question": "What is the powerhouse of the cell?",
  "options": ["Mitochondria", "Nucleus", "Ribosome", "Chloroplast"],
  "answer": "Mitochondria",
  "explanation": "Mitochondria generate most of the cell's ATP, which is used as a source of chemical energy."
}

**Example "Short Answer" structure:**
{
  "type": "Short Answer",
  "question": "Explain the role of chlorophyll in photosynthesis.",
  "answer": "Chlorophyll is the primary pigment in plants that absorbs light energy from the sun, which is then used to convert carbon dioxide and water into glucose (energy) and oxygen.",
  "explanation": "It's what gives plants their green color and is essential for the first step of photosynthesis."
}`;
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: { responseMimeType: "application/json" }
        });
        
        const rawOutput = JSON.parse(response.text);

        // Transform the AI response into the format our renderer expects
        const formattedOutput = {
            cards: rawOutput.questions.map(q => {
                let content = `<p class="question-text">${q.question}</p>`;
                if (q.options) {
                    content += `<ul class="question-options">${q.options.map(o => `<li>${o}</li>`).join('')}</ul>`;
                }
                content += `<details><summary>Show Answer</summary>
                                <p><strong>Answer:</strong> ${q.answer}</p>`;
                if (q.explanation) {
                    content += `<p><em>${q.explanation}</em></p>`;
                }
                content += `</details>`;
                return {
                    title: `${q.type} Question`,
                    content: content
                };
            })
        };

        setState({
            teacherSuiteState: {
                ...state.teacherSuiteState,
                [stateKey]: { ...state.teacherSuiteState[stateKey], loading: false, output: formattedOutput },
            }
        });
    } catch (error) {
        console.error("Question Generator API Error:", error);
        setState({
            teacherSuiteState: {
                ...state.teacherSuiteState,
                [stateKey]: { ...state.teacherSuiteState[stateKey], loading: false, error: error.message },
            }
        });
    }
}

// Lab Report Assistant - Enhanced Handler
async function handleLabReportAssistantSubmit(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const stateKey = 'labReportAssistantState';

    setState({
        teacherSuiteState: {
            ...state.teacherSuiteState,
            [stateKey]: { ...state.teacherSuiteState[stateKey], loading: true, error: null, output: null },
        }
    });

    try {
        const values = getFormValues(form);
        const dataInstruction = values.data 
            ? `Use the following provided raw data: ${values.data}.` 
            : 'Generate realistic sample data for this experiment.';
            
        const prompt = `
Act as a meticulous science researcher and educator generating a model, A+ grade lab report.

**Report Specifications:**
- **Topic:** ${values.topic}
- **Grade Level:** ${values.gradeLevel}
- **Hypothesis (if provided):** ${values.hypothesis || 'To be generated by AI.'}
- **Materials (if provided):** ${values.materials || 'To be generated by AI.'}
- **Data:** ${dataInstruction}

**CRITICAL INSTRUCTIONS:**
1.  The entire output MUST be a single, valid JSON object.
2.  The JSON object must adhere to this exact schema:
    {
      "title": "string",
      "introduction": {
        "background": "string",
        "objective": "string",
        "hypothesis": "string" // A formal "If..., then..." statement.
      },
      "materials": ["string"],
      "procedure": ["string"], // Numbered, step-by-step list.
      "results": {
        "summary": "string", // A text summary of the findings.
        "dataTable": {
          "headers": ["string"], // e.g., ["Temperature (°C)", "Reaction Rate (mm/min)"]
          "rows": [["string" | number]] // An array of arrays, representing table rows.
        },
        "visualization": {
            "type": "bar_chart",
            "x_axis_label": "string",
            "y_axis_label": "string",
            "title": "string"
        }
      },
      "analysis": "string", // Detailed discussion of results, linking back to the hypothesis.
      "conclusion": "string" // Summary of findings and potential sources of error.
    }
3.  The data in 'dataTable' should be clean and structured. The number of columns in each row MUST match the number of headers. The second column should contain the primary numerical data for visualization.
4.  The language and complexity must be appropriate for the specified grade level.
5.  The report must be scientifically accurate and logically sound.
`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: { responseMimeType: "application/json" }
        });
        
        const outputData = JSON.parse(response.text);

        setState({
            teacherSuiteState: {
                ...state.teacherSuiteState,
                [stateKey]: { ...state.teacherSuiteState[stateKey], loading: false, output: outputData },
            }
        });
    } catch (error) {
        console.error("Lab Report Assistant API Error:", error);
        setState({
            teacherSuiteState: {
                ...state.teacherSuiteState,
                [stateKey]: { ...state.teacherSuiteState[stateKey], loading: false, error: `Failed to generate lab report. Details: ${error.message}` },
            }
        });
    }
}

// Hypothesis Generator - Enhanced Handler
async function handleHypothesisSubmit(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const stateKey = 'hypothesisGeneratorState';

    setState({
        teacherSuiteState: {
            ...state.teacherSuiteState,
            [stateKey]: { ...state.teacherSuiteState[stateKey], loading: true, error: null, output: null },
        }
    });

    try {
        const values = getFormValues(form);
        const prompt = `
You are an expert science educator guiding a student in creating a strong, testable hypothesis.

**Student's Idea:**
- **Initial Observation:** ${values.observation}
- **What I Will Change (Independent Variable):** ${values.iv}
- **What I Will Measure (Dependent Variable):** ${values.dv}
- **Grade Level:** ${values.gradeLevel}

**CRITICAL INSTRUCTIONS:**
1.  The entire output MUST be a single, valid JSON object. No markdown.
2.  The JSON object must adhere to this exact schema:
    {
      "fullStatement": "string", // The complete hypothesis in the format "If [change], then [effect], because [reasoning]."
      "formattedHypothesis": {
        "if": "string", // The 'if' part (change in independent variable).
        "then": "string", // The 'then' part (predicted effect on dependent variable).
        "because": "string" // The scientific reasoning, appropriate for the grade level.
      },
      "variables": {
        "independent": {
          "name": "string", // Name of the IV.
          "howToChange": "string" // How it will be manipulated.
        },
        "dependent": {
          "name": "string", // Name of the DV.
          "howToMeasure": "string" // How it will be measured.
        },
        "controlled": ["string"] // An array of at least 3 crucial variables to keep constant.
      },
      "testingProtocol": {
        "title": "string", // "How to Test This Hypothesis"
        "steps": ["string"] // A simplified, high-level list of 4-5 experimental steps.
      },
      "feedback": {
        "strength": "string", // Why this is a strong hypothesis (e.g., "It is specific, predictive, and testable.").
        "pitfall": "string" // A common pitfall to avoid (e.g., "Avoid wording it as a question or making it too broad.").
      }
    }
3.  Ensure the "because" clause provides a plausible scientific reason.
4.  The content must be scientifically accurate and the language appropriate for the specified grade level.
`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: { responseMimeType: "application/json" }
        });
        
        const outputData = JSON.parse(response.text);

        setState({
            teacherSuiteState: {
                ...state.teacherSuiteState,
                [stateKey]: { ...state.teacherSuiteState[stateKey], loading: false, output: outputData },
            }
        });
    } catch (error) {
        console.error("Hypothesis Generator API Error:", error);
        setState({
            teacherSuiteState: {
                ...state.teacherSuiteState,
                [stateKey]: { ...state.teacherSuiteState[stateKey], loading: false, error: `Failed to generate hypothesis. Details: ${error.message}` },
            }
        });
    }
}


// Safety Protocol Generator - Enhanced Handler
async function handleSafetyProtocolSubmit(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const stateKey = 'safetyProtocolGeneratorState';

    setState({
        teacherSuiteState: {
            ...state.teacherSuiteState,
            [stateKey]: { ...state.teacherSuiteState[stateKey], loading: true, error: null, output: null },
        }
    });

    try {
        const values = getFormValues(form);
        
        const prompt = `
You are a certified lab safety officer creating a safety protocol document for a school science lab.

**Lab Context:**
- **Specific Hazards/Equipment:** ${values.hazards}
- **Student Experience Level:** ${values.experienceLevel}

**CRITICAL INSTRUCTIONS:**
1.  The entire output MUST be a single, valid JSON object.
2.  The JSON object must follow this exact schema:
    {
      "title": "string", // A clear title, e.g., "Safety Protocol: Dissection with Scalpels"
      "generalRules": [ "string" ], // General lab rules (e.g., "Always wear safety goggles").
      "equipmentSafety": [
        {
          "equipment": "string", // Name of specific equipment/chemical from the context.
          "guidelines": [ "string" ] // Specific safety guidelines for this item.
        }
      ],
      "emergencyProcedures": [
        {
          "scenario": "string", // e.g., "Minor Cut", "Chemical Spill", "Fire"
          "icon": "string", // An appropriate emoji (e.g., "🩹", "🧪", "🔥")
          "steps": [ "string" ] // Step-by-step instructions for this emergency.
        }
      ],
      "teacherResponsibilities": [ "string" ], // Pre-lab and during-lab duties for the teacher.
      "studentResponsibilities": [ "string" ], // Pre-lab and during-lab duties for students.
      "disposalNotes": "string" // Instructions for safe disposal of materials.
    }
3.  Base the protocols directly on the hazards and experience level provided.
4.  Be comprehensive and clear. Use simple language appropriate for the student level.
5.  Generate at least 2 relevant emergency procedures.
`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: { responseMimeType: "application/json" }
        });
        
        const outputData = JSON.parse(response.text);

        setState({
            teacherSuiteState: {
                ...state.teacherSuiteState,
                [stateKey]: { ...state.teacherSuiteState[stateKey], loading: false, output: outputData },
            }
        });
    } catch (error) {
        console.error("Safety Protocol API Error:", error);
        setState({
            teacherSuiteState: {
                ...state.teacherSuiteState,
                [stateKey]: { ...state.teacherSuiteState[stateKey], loading: false, error: `Failed to generate protocols. The AI may have returned an unexpected format. Details: ${error.message}` },
            }
        });
    }
}

// Field Trip Planner - Enhanced Handler
async function handleFieldTripPlannerSubmit(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const stateKey = 'fieldTripPlannerState';

    setState({
        teacherSuiteState: {
            ...state.teacherSuiteState,
            [stateKey]: { ...state.teacherSuiteState[stateKey], loading: true, error: null, output: null },
        }
    });

    try {
        const values = getFormValues(form);
        
        const prompt = `
Act as an expert field trip coordinator for a science class. Create a comprehensive field trip plan document.

**Trip Details:**
- **Location:** ${values.location}
- **Learning Goals:** ${values.goals}
- **Grade Level:** ${values.gradeLevel}
- **Number of Students:** ${values.students}
- **Specific Focus Areas:** ${values.focus || 'General exploration related to learning goals.'}

**CRITICAL INSTRUCTIONS:**
1.  The entire output MUST be a single, valid JSON object.
2.  The JSON object must adhere to this exact schema:
    {
      "tripTitle": "string", 
      "location": "string",
      "gradeLevel": "string",
      "overview": "string", 
      "logistics": {
        "contactInfo": "string",
        "transportation": "string",
        "studentChaperoneRatio": "string",
        "suggestedTiming": "string"
      },
      "learningObjectives": ["string"],
      "timeline": [
        {
          "phase": "string", 
          "icon": "string", 
          "activities": [
            {
              "time": "string",
              "title": "string",
              "description": "string"
            }
          ]
        }
      ],
      "checklists": {
        "teacher": ["string"],
        "student": ["string"]
      },
      "chaperoneGuide": {
        "introduction": "string",
        "responsibilities": ["string"]
      }
    }
3.  Organize the timeline logically into three distinct phases: "Pre-Trip" (icon: "🏫"), "On-Site" (icon: "📍"), and "Post-Trip" (icon: "📝").
4.  For On-Site activities, use specific times (e.g., "9:00 AM"). For others, use relative timing (e.g., "1 Week Before").
5.  The on-site schedule should be detailed and realistic for the grade level.
6.  All content must be practical, educational, and engaging.
`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: { responseMimeType: "application/json" }
        });
        
        const outputData = JSON.parse(response.text);

        setState({
            teacherSuiteState: {
                ...state.teacherSuiteState,
                [stateKey]: { ...state.teacherSuiteState[stateKey], loading: false, output: outputData },
            }
        });
    } catch (error) {
        console.error("Field Trip Planner API Error:", error);
        setState({
            teacherSuiteState: {
                ...state.teacherSuiteState,
                [stateKey]: { ...state.teacherSuiteState[stateKey], loading: false, error: `Failed to generate trip plan. Details: ${error.message}` },
            }
        });
    }
}

// Newsletter Generator - Enhanced Handler
async function handleNewsletterSubmit(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const stateKey = 'newsletterGeneratorState';

    setState({
        teacherSuiteState: {
            ...state.teacherSuiteState,
            [stateKey]: { ...state.teacherSuiteState[stateKey], loading: true, error: null, output: null },
        }
    });

    try {
        const values = getFormValues(form);
        const prompt = `
Act as an engaging and professional science teacher creating a weekly newsletter for parents.

**Newsletter Content:**
- **Title:** ${values.title}
- **Class Name:** ${values.className}
- **Recap of Recent Achievements:** ${values.achievements}
- **Upcoming Topics:** ${values.topics}
- **Key Dates:** ${values.keyDates || 'None specified.'}
- **Personal Note from Teacher:** ${values.personalNote || ''}

**CRITICAL INSTRUCTIONS:**
1.  The entire output MUST be a single, valid JSON object. No markdown.
2.  The JSON object must adhere to this exact schema:
    {
      "newsletterTitle": "string",
      "date": "string",
      "className": "string",
      "teacherNote": {
        "title": "string",
        "content": "string"
      },
      "thisWeekRecap": {
        "title": "string",
        "content": "string"
      },
      "lookingAhead": {
        "title": "string",
        "content": "string"
      },
      "keyDates": {
        "title": "string",
        "dates": [
          {
            "date": "string",
            "event": "string"
          }
        ]
      }
    }
3.  Write in a warm, professional, and accessible tone for parents.
4.  If no key dates are provided, the "dates" array should be empty.
5.  Format content with paragraphs (<p>) and lists (<ul><li>) for readability.
`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: { responseMimeType: "application/json" }
        });

        const outputData = JSON.parse(response.text);

        setState({
            teacherSuiteState: {
                ...state.teacherSuiteState,
                [stateKey]: { ...state.teacherSuiteState[stateKey], loading: false, output: outputData },
            }
        });
    } catch (error) {
        console.error("Newsletter Generator API Error:", error);
        setState({
            teacherSuiteState: {
                ...state.teacherSuiteState,
                [stateKey]: { ...state.teacherSuiteState[stateKey], loading: false, error: `Failed to generate newsletter. Details: ${error.message}` },
            }
        });
    }
}

// Experimental Design - Enhanced Handler
async function handleExperimentalDesignSubmit(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const stateKey = 'experimentalDesignHelperState';

    setState({
        teacherSuiteState: {
            ...state.teacherSuiteState,
            [stateKey]: { ...state.teacherSuiteState[stateKey], loading: true, error: null, output: null },
        }
    });

    try {
        const values = getFormValues(form);
        const prompt = `
Act as an experienced science teacher and researcher helping design a robust experiment.

**Experiment Details:**
- **Research Question:** ${values.researchQuestion}
- **Grade Level:** ${values.gradeLevel}
- **Suggested Independent Variable:** ${values.independentVariable || 'To be determined by AI.'}
- **Suggested Dependent Variable:** ${values.dependentVariable || 'To be determined by AI.'}
- **Available Materials:** ${values.materials || 'To be determined by AI.'}

**CRITICAL INSTRUCTIONS:**
1.  The entire output MUST be a single, valid JSON object.
2.  The JSON object must adhere to this exact schema:
    {
      "title": "string", // An engaging title for the experiment.
      "hypothesis": "string", // A testable "If..., then..." hypothesis based on the research question.
      "variables": {
        "independent": {
          "name": "string",
          "description": "string" // How it will be changed/manipulated.
        },
        "dependent": {
          "name": "string",
          "description": "string" // How it will be measured.
        },
        "controlled": ["string"] // An array of at least 3 crucial variables to keep constant.
      },
      "materials": ["string"], // A bulleted list of all necessary materials.
      "safetyPrecautions": ["string"], // A bulleted list of important safety warnings.
      "procedure": ["string"], // A numbered, step-by-step list outlining the experimental procedure.
      "dataCollection": "string" // A description of what data to collect and how to organize it (e.g., in a table).
    }
3.  The procedure must be clear, logical, and appropriate for the specified grade level.
4.  If materials are suggested, incorporate them. If not, suggest common and accessible materials.
5.  All content must be scientifically sound.
`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: { responseMimeType: "application/json" }
        });
        
        const outputData = JSON.parse(response.text);

        setState({
            teacherSuiteState: {
                ...state.teacherSuiteState,
                [stateKey]: { ...state.teacherSuiteState[stateKey], loading: false, output: outputData },
            }
        });
    } catch (error) {
        console.error("Experimental Design API Error:", error);
        setState({
            teacherSuiteState: {
                ...state.teacherSuiteState,
                [stateKey]: { ...state.teacherSuiteState[stateKey], loading: false, error: `Failed to generate experimental design. Details: ${error.message}` },
            }
        });
    }
}


// Experimental Error Analysis - Enhanced Handler
async function handleErrorAnalysisSubmit(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const stateKey = 'experimentalErrorAnalysisState';

    setState({
        teacherSuiteState: {
            ...state.teacherSuiteState,
            [stateKey]: { ...state.teacherSuiteState[stateKey], loading: true, error: null, output: null },
        }
    });

    try {
        const values = getFormValues(form);
        const rubric = values.rubric ? `The analysis should be guided by the following rubric: ${values.rubric}` : "Use standard scientific evaluation criteria.";
        
        const prompt = `
Act as an expert science teacher providing detailed feedback on a student's lab report.

**Context:**
- **Experiment Goal:** ${values.problem}
- **Student's Report:** 
---
${values.studentWork}
---
- **Grading Criteria:** ${rubric}

**CRITICAL INSTRUCTIONS:**
1.  The entire output MUST be a single, valid JSON object.
2.  The JSON object must adhere to this exact schema:
    {
      "overallScore": number, // A score from 0 to 100.
      "overallFeedback": "string", // A summary paragraph.
      "criteriaBreakdown": [
        {
          "criterion": "string", // e.g., "Hypothesis", "Procedure", "Data Analysis"
          "score": "string", // e.g., "8/10"
          "feedback": "string", // Specific feedback for this section.
          "studentExcerpt": "string" // The exact, relevant quote from the student's report.
        }
      ],
      "positivePoints": ["string"], // An array of things the student did well.
      "suggestionsForImprovement": ["string"] // An array of actionable suggestions.
    }
3.  Analyze the report section by section (Hypothesis, Procedure, Data, Analysis, Conclusion).
4.  For each section in 'criteriaBreakdown', provide a score, specific feedback, and extract the relevant excerpt from the student's work.
5.  Calculate an overall score based on the section scores.
6.  Provide both positive reinforcement and constructive criticism.
`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: { responseMimeType: "application/json" }
        });
        
        const outputData = JSON.parse(response.text);

        setState({
            teacherSuiteState: {
                ...state.teacherSuiteState,
                [stateKey]: { ...state.teacherSuiteState[stateKey], loading: false, output: outputData },
            }
        });
    } catch (error) {
        console.error("Error Analysis API Error:", error);
        setState({
            teacherSuiteState: {
                ...state.teacherSuiteState,
                [stateKey]: { ...state.teacherSuiteState[stateKey], loading: false, error: `Failed to analyze report. The AI may have returned an unexpected format. Details: ${error.message}` },
            }
        });
    }
}

const threeDSchema = {
    type: Type.OBJECT,
    properties: {
        atoms: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    id: { type: Type.STRING },
                    element: { type: Type.STRING },
                    position: { type: Type.STRING },
                    radius: { type: Type.NUMBER },
                    color: { type: Type.STRING },
                },
                required: ["id", "element", "position", "radius", "color"],
            },
        },
        bonds: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    from: { type: Type.STRING },
                    to: { type: Type.STRING },
                    radius: { type: Type.NUMBER },
                    color: { type: Type.STRING, nullable: true },
                },
                required: ["from", "to"],
            },
        },
        annotations: {
            type: Type.ARRAY,
            nullable: true,
            items: {
                type: Type.OBJECT,
                properties: {
                    text: { type: Type.STRING },
                    position: { type: Type.STRING },
                    color: { type: Type.STRING, nullable: true },
                },
                required: ["text", "position"],
            },
        },
    },
    required: ["atoms", "bonds"],
};

async function generate3DModel(prompt) {
    setState({ activeSuite: 'student', activeTabs: { ...state.activeTabs, student: 'threeDViewer' } });
    
    // Immediately set loading state for the 3D viewer
    const viewerState = state.studentSuiteState.threeDViewerState;
     setState({
        studentSuiteState: {
            ...state.studentSuiteState,
            threeDViewerState: {
                ...viewerState,
                loading: true, error: null, sceneHtml: null, infoHtml: null,
                scenes: {}, chat: null, messages: [], quizHtml: null, prompt: prompt,
            }
        }
    });


    const scenePrompt = `Provide the 3D data for a "${prompt}" as a "ball and stick" model.
CRITICAL REQUIREMENTS:
1. The output must be valid JSON matching the provided schema.
2. "atoms": [{"id": "string", "element": "string", "position": "x y z", "radius": "number", "color": "hex_string"}].
3. "bonds": [{"from": "#atom_id", "to": "#atom_id", "radius": "number"}].
4. "annotations": [{"text": "string", "position": "x y z"}]. For example, show bond angles.`;

    const infoPrompt = `Provide detailed educational information about "${prompt}".
CRITICAL REQUIREMENTS:
1. The entire output MUST be a single JSON object.
2. The JSON object must have one key: "cards", which is an array of objects.
3. Each object in the array must have a "title" (string) and "content" (string with HTML).
4. Provide cards with titles: "Key Properties", "Chemical Reactivity", and "Real-World Applications".`;

    const [sceneResult, infoResult] = await Promise.allSettled([
        ai.models.generateContent({ 
            model: 'gemini-2.5-flash', 
            contents: scenePrompt, 
            config: { 
                responseMimeType: "application/json",
                responseSchema: threeDSchema,
            } 
        }),
        ai.models.generateContent({ model: 'gemini-2.5-flash', contents: infoPrompt, config: { responseMimeType: "application/json" } })
    ]);

    let sceneData = null;
    let infoData = null;
    let apiError = null;

    if (sceneResult.status === 'fulfilled') {
        try {
            sceneData = JSON.parse(sceneResult.value.text);
        } catch (e) {
            apiError = `Failed to parse 3D model data. ${e.message}`;
        }
    } else {
        apiError = sceneResult.reason.message;
    }

    if (infoResult.status === 'fulfilled') {
         try {
            infoData = JSON.parse(infoResult.value.text);
        } catch (e) {
            apiError = (apiError ? apiError + " | " : "") + `Failed to parse information data. ${e.message}`;
        }
    } else {
        apiError = (apiError ? apiError + " | " : "") + infoResult.reason.message;
    }
    
    if (apiError && !sceneData && !infoData) {
        setState({
            studentSuiteState: {
                ...state.studentSuiteState,
                threeDViewerState: { ...state.studentSuiteState.threeDViewerState, loading: false, error: `3D Viewer API Error: ${apiError}` }
            }
        });
        return;
    }

    const finalSceneHtml = sceneData ? buildSceneFromData(sceneData) : `<a-scene embedded renderer="colorManagement: true; useLegacyLights: false;"><a-text value="${apiError || 'Failed to generate 3D model.'}" position="-1 1.6 -3" color="red" font="https://cdn.aframe.io/fonts/Exo2Bold.fnt"></a-text></a-scene>`;
    const finalInfoHtml = infoData ? infoData.cards.map(c => `<div class="content-card blue"><h3>${c.title}</h3><div>${c.content}</div></div>`).join('') : `<div class="error-card">${apiError || "Could not load information."}</div>`;
    
    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: { systemInstruction: `You are an expert science tutor explaining the 3D model of ${prompt}. Keep answers concise and related to the model.` }
    });
        
    setState({
        studentSuiteState: {
            ...state.studentSuiteState,
            threeDViewerState: {
                ...state.studentSuiteState.threeDViewerState,
                loading: false,
                uiState: 'info',
                scenes: { 'ball_and_stick': finalSceneHtml },
                sceneHtml: finalSceneHtml,
                infoHtml: finalInfoHtml,
                chat: chat,
                messages: [{ role: 'ai', content: finalInfoHtml, isHtml: true }]
            }
        }
    });
}

function processTextbookHtml(html) {
    if(!html) return '';
    const viewIn3DRegex = /\[View (.*?) in 3D\]/g;
    return html.replace(viewIn3DRegex, (match, p1) => 
        `<button class="view-in-3d-btn" data-action="view-in-3d" data-prompt="${p1.trim()}">🔬 ${match}</button>`
    );
}

// --- STUDENT SUITE ---

// Science in the Wild - Fully Implemented
async function handleUseCamera() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        setState({ studentSuiteState: { ...state.studentSuiteState, scienceInTheWildState: { ...state.studentSuiteState.scienceInTheWildState, uiState: 'camera', stream: stream, error: null } } });
    } catch (err) {
        console.error("Camera access denied:", err);
        setState({ studentSuiteState: { ...state.studentSuiteState, scienceInTheWildState: { ...state.studentSuiteState.scienceInTheWildState, error: "Camera access was denied. Please allow camera permissions in your browser settings to use this feature." } } });
    }
}

function handleCancelCamera() {
    const { stream } = state.studentSuiteState.scienceInTheWildState;
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }
    setState({ studentSuiteState: { ...state.studentSuiteState, scienceInTheWildState: { ...state.studentSuiteState.scienceInTheWildState, uiState: 'initial', stream: null } } });
}

async function handleCaptureImage() {
    const videoElement = document.getElementById('camera-stream') as HTMLVideoElement;
    if (!videoElement) return;

    const canvas = document.createElement('canvas');
    canvas.width = videoElement.videoWidth;
    canvas.height = videoElement.videoHeight;
    const context = canvas.getContext('2d');
    context.drawImage(videoElement, 0, 0, canvas.width, canvas.height);
    const imageData = canvas.toDataURL('image/jpeg');
    
    handleCancelCamera(); // Turn off the camera stream
    await analyzeImage(imageData);
}

function handleUploadImage(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = async (e) => {
            await analyzeImage(e.target.result as string);
        };
        reader.readAsDataURL(file);
    }
}

async function analyzeImage(base64ImageData) {
    setState({ studentSuiteState: { ...state.studentSuiteState, scienceInTheWildState: { ...state.studentSuiteState.scienceInTheWildState, uiState: 'analyzing', imageData: base64ImageData, analysisResult: null, error: null } } });
    
    const imagePart = {
        inlineData: {
            mimeType: 'image/jpeg',
            data: base64ImageData.split(',')[1],
        },
    };

    const textPart = {
        text: `You are a science expert named 'Wild-AI'. Your task is to analyze an image and identify interesting scientific phenomena or objects within it.

CRITICAL INSTRUCTIONS:
1.  Respond with a single, valid JSON object.
2.  The JSON object must have one key: "analysis".
3.  The "analysis" value should be an object with two keys: "overall_summary" (a brief, engaging one-sentence summary of the science in the image) and "hotspots" (an array).
4.  Each object in the "hotspots" array represents a point of interest and MUST have these keys:
    - "x": (number) The horizontal position as a percentage (0-100) from the left.
    - "y": (number) The vertical position as a percentage (0-100) from the top.
    - "title": (string) A short, catchy title for the scientific concept (e.g., "Photosynthesis in Action", "Surface Tension").
    - "explanation": (string, HTML-formatted) A detailed, educational explanation of the concept, suitable for a curious student. Start with a <h2> tag for the title.
5.  Identify between 2 and 4 distinct hotspots. Be creative and find interesting details.`
    };
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [imagePart, textPart] },
            config: { responseMimeType: "application/json" }
        });
        const result = JSON.parse(response.text);

        setState({ studentSuiteState: { ...state.studentSuiteState, scienceInTheWildState: { ...state.studentSuiteState.scienceInTheWildState, uiState: 'result', analysisResult: result.analysis } } });
    } catch (error) {
        console.error("Image analysis error:", error);
        setState({ studentSuiteState: { ...state.studentSuiteState, scienceInTheWildState: { ...state.studentSuiteState.scienceInTheWildState, uiState: 'result', error: `Image analysis failed. ${error.message}` } } });
    }
}

function handleHotspotClick(hotspot) {
    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: { systemInstruction: `You are an expert science tutor explaining "${hotspot.title}". The user has just seen an image of this and your initial explanation. Answer their follow-up questions concisely and enthusiastically.` }
    });

    setState({
        studentSuiteState: {
            ...state.studentSuiteState,
            scienceInTheWildState: {
                ...state.studentSuiteState.scienceInTheWildState,
                uiState: 'chatting',
                activeHotspot: hotspot,
                chat: chat,
                messages: [{ role: 'ai', content: hotspot.explanation, isHtml: true }]
            }
        }
    });
}

async function handleWildChatSubmit(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const input = form.querySelector('input[name="wildChat"]') as HTMLInputElement;
    const message = input.value.trim();
    if (!message) return;

    const { chat, messages } = state.studentSuiteState.scienceInTheWildState;
    const newMessages = [...messages, { role: 'user', content: message }];
    input.value = '';

    setState({
        studentSuiteState: {
            ...state.studentSuiteState,
            scienceInTheWildState: { ...state.studentSuiteState.scienceInTheWildState, messages: newMessages, loading: true }
        }
    });

    try {
        const response = await chat.sendMessage({ message });
        const aiMessage = response.text;
        const updatedMessages = [...newMessages, { role: 'ai', content: aiMessage }];
        setState({ studentSuiteState: { ...state.studentSuiteState, scienceInTheWildState: { ...state.studentSuiteState.scienceInTheWildState, messages: updatedMessages, loading: false } } });
    } catch (error) {
        console.error("Wild Chat Error:", error);
        const errorMessages = [...newMessages, { role: 'ai', content: "Sorry, I encountered an error. Please try again." }];
        setState({ studentSuiteState: { ...state.studentSuiteState, scienceInTheWildState: { ...state.studentSuiteState.scienceInTheWildState, messages: errorMessages, loading: false } } });
    }
}

function handleAddToJournal() {
    const { imageData, analysisResult, messages, activeHotspot } = state.studentSuiteState.scienceInTheWildState;
    if (!imageData || !analysisResult) return;

    const entry = {
        id: generateId(),
        date: new Date().toISOString(),
        image: imageData,
        title: analysisResult.overall_summary,
        hotspots: analysisResult.hotspots,
        chatHistory: messages, // save the full chat
    };
    
    const newEntries = [entry, ...state.studentSuiteState.fieldJournalState.entries];
    setState({ 
        studentSuiteState: { ...state.studentSuiteState, fieldJournalState: { ...state.studentSuiteState.fieldJournalState, entries: newEntries } },
    });
    
    // Briefly show a confirmation
    const journalBtn = document.querySelector('[data-action="add-to-journal"]') as HTMLButtonElement;
    if (journalBtn) {
        journalBtn.textContent = '✅ Added!';
        setTimeout(() => {
            journalBtn.textContent = t('buttons.addToJournal');
        }, 2000);
    }
}

function cleanupScienceInTheWild() {
    const { stream } = state.studentSuiteState.scienceInTheWildState;
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }
    setState({
        studentSuiteState: {
            ...state.studentSuiteState,
            scienceInTheWildState: {
                uiState: 'initial',
                stream: null,
                imageData: null,
                analysisResult: null,
                activeHotspot: null,
                chat: null,
                messages: [],
                loading: false,
                error: null,
            }
        }
    });
}

function handleStartOverWild() {
    cleanupScienceInTheWild();
}

// 3D Viewer - NEW DATA-DRIVEN ARCHITECTURE
function buildSceneFromData(data) {
    if (!data) return '';

    const atoms = Array.isArray(data.atoms) ? data.atoms : [];
    const bonds = Array.isArray(data.bonds) ? data.bonds : [];
    const annotations = Array.isArray(data.annotations) ? data.annotations : [];

    const atomsHtml = atoms.map(atom =>
        `<a-sphere id="${atom.id}" position="${atom.position}" radius="${atom.radius}" color="${atom.color}"></a-sphere>`
    ).join('\n');

    const bondsHtml = bonds.map(bond =>
        `<a-cylinder from="${bond.from}" to="${bond.to}" radius="${bond.radius || 0.05}" color="${bond.color || '#ccc'}"></a-cylinder>`
    ).join('\n');

    const annotationsHtml = annotations.map(note =>
        `<a-text value="${note.text}" position="${note.position}" color="${note.color || 'white'}" align="center" width="4" font="https://cdn.aframe.io/fonts/Exo2Bold.fnt"></a-text>`
    ).join('\n');

    return `
        <a-scene embedded renderer="colorManagement: true; useLegacyLights: false;">
            <a-entity camera look-controls wasd-controls position="0 1.6 5"></a-entity>
            <a-light type="ambient" color="#888"></a-light>
            <a-light type="directional" color="#fff" intensity="0.6" position="-1 2 1"></a-light>
            <a-sky color="#1a1a1a"></a-sky>
            <a-entity id="molecule">
                ${atomsHtml}
                ${bondsHtml}
                ${annotationsHtml}
            </a-entity>
        </a-scene>
    `;
}
// 3D Viewer - NEW ROBUST SUBMIT HANDLER
async function handleThreeDViewerSubmit(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const prompt = (form.querySelector('[name="viewerPrompt"]') as HTMLInputElement).value;
    await generate3DModel(prompt);
}
async function handleChangeModelRepresentation(modelType) {
    const viewerState = state.studentSuiteState.threeDViewerState;
    if (viewerState.scenes[modelType]) {
        setState({ studentSuiteState: { ...state.studentSuiteState, threeDViewerState: { ...viewerState, currentModelType: modelType, sceneHtml: viewerState.scenes[modelType] } } });
        return;
    }

    setState({ studentSuiteState: { ...state.studentSuiteState, threeDViewerState: { ...viewerState, loading: true } } });

    const promptText = `Provide the 3D data for a "${viewerState.prompt}" for a "${modelType}" representation.
CRITICAL REQUIREMENTS:
1.  The output MUST be a valid JSON object matching the provided schema.
2.  Adjust atom radii and bond presence based on the representation. For "space_filling", radii should be larger and bonds might be omitted. For "interaction", show multiple molecules and use the "annotations" key for dashed lines representing hydrogen bonds.
Example atom: { "id": "O1", "element": "O", "position": "0 1.6 0", "radius": 0.4, "color": "#FF0000" }`;
    
    try {
        const response = await ai.models.generateContent({ 
            model: 'gemini-2.5-flash', 
            contents: promptText, 
            config: { 
                responseMimeType: "application/json",
                responseSchema: threeDSchema
            } 
        });
        const sceneData = JSON.parse(response.text);
        const finalSceneHtml = buildSceneFromData(sceneData);
        const newScenes = { ...viewerState.scenes, [modelType]: finalSceneHtml };
        setState({
            studentSuiteState: {
                ...state.studentSuiteState,
                threeDViewerState: {
                    ...viewerState,
                    loading: false,
                    scenes: newScenes,
                    currentModelType: modelType,
                    sceneHtml: finalSceneHtml,
                }
            }
        });
    } catch (error) {
        console.error("Change Representation Error:", error);
        setState({
            studentSuiteState: {
                ...state.studentSuiteState,
                threeDViewerState: {
                    ...viewerState,
                    loading: false,
                    error: `Failed to generate the "${modelType}" view. Details: ${error.message}`,
                }
            }
        });
    }
}
async function handleThreeDViewerChatSubmit(event) { event.preventDefault(); /* ... */ }
async function handleStart3DQuiz() { /* ... */ }

// Exam Prep Center
function loadExamPrepData() {
    // This would typically come from a DB, but we mock it here.
    const exams = {
        'bio101-midterm': { name: 'Biology 101 Midterm', topics: ['Cell Biology', 'Genetics', 'Photosynthesis', 'Cellular Respiration', 'DNA Structure'] },
        'chem201-final': { name: 'Chemistry 201 Final', topics: ['Stoichiometry', 'Gas Laws', 'Thermochemistry', 'Atomic Structure', 'Chemical Bonding', 'Acids and Bases'] },
        'phys100-quiz': { name: 'Physics 100 Forces Quiz', topics: ['Newtons Laws of Motion', 'Friction', 'Gravity', 'Work and Energy'] }
    };
    const history = {
        'bio101-midterm': [{ date: '2024-05-10', score: 75 }, { date: '2024-05-15', score: 88 }],
        'chem201-final': [{ date: '2024-05-12', score: 62 }],
    };
    const weaknesses = ['Thermochemistry', 'Acids and Bases'];
    const strengths = ['Cell Biology', 'Newtons Laws of Motion'];

    setState({ studentSuiteState: { ...state.studentSuiteState, examPrepCenterState: { ...state.studentSuiteState.examPrepCenterState, exams, history, weaknesses, strengths } } });
}

async function handleExamSelectChange(event) {
    const examId = event.target.value;
    setState({ studentSuiteState: { ...state.studentSuiteState, examPrepCenterState: { ...state.studentSuiteState.examPrepCenterState, selectedExam: examId } } });
}

async function handleStartPracticeTest(isTargeted = false) {
    const examState = state.studentSuiteState.examPrepCenterState;
    const selectedExam = examState.exams[examState.selectedExam];
    if (!selectedExam) return;

    setState({ studentSuiteState: { ...state.studentSuiteState, examPrepCenterState: { ...examState, loading: true, error: null } } });
    
    const topics = isTargeted && examState.weaknesses.length > 0 ? examState.weaknesses : selectedExam.topics;
    const numQuestions = isTargeted ? 5 : 10;

    const prompt = `Generate a practice test.
- **Topics:** ${topics.join(', ')}
- **Number of Questions:** ${numQuestions}

CRITICAL INSTRUCTIONS:
1.  The entire output MUST be a single JSON object.
2.  The JSON object must have one key: "questions", which is an array.
3.  Each object in the "questions" array must have:
    - "question": (string) The question text.
    - "options": (array of 4 strings) A list of possible choices.
    - "answer": (string) The full text of the correct option.
    - "topic": (string) The specific topic this question relates to.`;

    try {
        const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt, config: { responseMimeType: "application/json" } });
        const data = JSON.parse(response.text);

        setState({
            studentSuiteState: {
                ...state.studentSuiteState,
                examPrepCenterState: {
                    ...examState,
                    loading: false,
                    uiState: 'test',
                    activeTest: data.questions,
                    currentQuestionIndex: 0,
                    userAnswers: []
                }
            }
        });
    } catch (error) {
        console.error("Practice test generation error:", error);
        setState({ studentSuiteState: { ...state.studentSuiteState, examPrepCenterState: { ...examState, loading: false, error: `Failed to create test: ${error.message}` } } });
    }
}

async function handlePracticeTestAnswer(answer) {
    const examState = state.studentSuiteState.examPrepCenterState;
    const newAnswers = [...examState.userAnswers, answer];

    if (examState.currentQuestionIndex < examState.activeTest.length - 1) {
        setState({
            studentSuiteState: {
                ...state.studentSuiteState,
                examPrepCenterState: {
                    ...examState,
                    userAnswers: newAnswers,
                    currentQuestionIndex: examState.currentQuestionIndex + 1
                }
            }
        });
    } else {
        await submitPracticeTest(newAnswers);
    }
}

async function submitPracticeTest(finalAnswers) {
    const examState = state.studentSuiteState.examPrepCenterState;
    const { activeTest } = examState;

    setState({ studentSuiteState: { ...state.studentSuiteState, examPrepCenterState: { ...examState, loading: true, userAnswers: finalAnswers } } });

    let correctCount = 0;
    activeTest.forEach((q, i) => {
        if (q.answer === finalAnswers[i]) {
            correctCount++;
        }
    });
    const score = Math.round((correctCount / activeTest.length) * 100);

    const analysisPrompt = `A student just took a practice test. Analyze their performance to identify strengths and weaknesses.
- **Questions and Correct Answers:** ${JSON.stringify(activeTest.map(q => ({ question: q.question, answer: q.answer, topic: q.topic })))}
- **Student's Answers:** ${JSON.stringify(finalAnswers)}

CRITICAL INSTRUCTIONS:
1.  Respond with a single JSON object.
2.  The JSON object must have two keys: "strengths" and "weaknesses", both are arrays of topic strings.
3.  Identify topics where the student consistently answered correctly as strengths.
4.  Identify topics where the student consistently answered incorrectly as weaknesses.`;

    try {
        const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: analysisPrompt, config: { responseMimeType: "application/json" } });
        const analysis = JSON.parse(response.text);

        const newHistoryEntry = { date: new Date().toLocaleDateString(), score };
        const updatedHistory = { ...examState.history };
        if (!updatedHistory[examState.selectedExam]) {
            updatedHistory[examState.selectedExam] = [];
        }
        updatedHistory[examState.selectedExam].push(newHistoryEntry);
        
        // Merge new strengths/weaknesses with existing, removing duplicates
        const updatedStrengths = [...new Set([...examState.strengths, ...analysis.strengths])];
        const updatedWeaknesses = [...new Set([...examState.weaknesses, ...analysis.weaknesses])];


        setState({
            studentSuiteState: {
                ...state.studentSuiteState,
                examPrepCenterState: {
                    ...examState,
                    loading: false,
                    uiState: 'results',
                    testScore: score,
                    history: updatedHistory,
                    strengths: updatedStrengths.filter(s => !updatedWeaknesses.includes(s)), // A topic can't be both
                    weaknesses: updatedWeaknesses
                }
            }
        });

    } catch (error) {
        console.error("Test analysis error:", error);
         // Still show results, just without AI analysis
        setState({ studentSuiteState: { ...state.studentSuiteState, examPrepCenterState: { ...examState, loading: false, uiState: 'results', testScore: score, error: 'Could not get AI analysis.' } } });
    }
}

// Flashcard Generator
async function handleFlashcardGeneratorSubmit(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const values = getFormValues(form);
    
    const flashcardState = state.studentSuiteState.flashcardGeneratorState;
    setState({ studentSuiteState: { ...state.studentSuiteState, flashcardGeneratorState: { ...flashcardState, loading: true, error: null, output: null } } });
    
    const prompt = `
Act as a science educator. Create a set of flashcards for a ${values.gradeLevel} student on the topic of "${values.topic}".

CRITICAL INSTRUCTIONS:
1. The entire output MUST be a single, valid JSON object.
2. The JSON object must have a key "deckTitle" (string) and "cards" (an array of objects).
3. Generate exactly ${values.numCards} cards.
4. Each object in the "cards" array must have two keys: "term" (string) and "definition" (string).
5. The "term" should be a key concept or vocabulary word.
6. The "definition" should be a clear, concise explanation suitable for the grade level.
`;
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: { responseMimeType: "application/json" }
        });
        const data = JSON.parse(response.text);
        setState({ studentSuiteState: { ...state.studentSuiteState, flashcardGeneratorState: { ...state.studentSuiteState.flashcardGeneratorState, loading: false, output: data } } });
    } catch (error) {
        console.error("Flashcard Generator API Error:", error);
        setState({ studentSuiteState: { ...state.studentSuiteState, flashcardGeneratorState: { ...state.studentSuiteState.flashcardGeneratorState, loading: false, error: `Failed to generate flashcards. Details: ${error.message}` } } });
    }
}

// Concept Explainer
async function handleConceptExplainerSubmit(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const values = getFormValues(form);
    
    const conceptState = state.studentSuiteState.conceptExplainerState;
    setState({ studentSuiteState: { ...state.studentSuiteState, conceptExplainerState: { ...conceptState, loading: true, error: null, mainExplanation: null, analogy: null, quiz: null, topic: values.topic, gradeLevel: values.gradeLevel } } });
    
    const prompt = `Explain the science concept "${values.topic}" for a ${values.gradeLevel} student in an engaging and clear way. Use HTML for formatting. Return as a single JSON object with one key: "explanation".`;
    
    try {
        const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt, config: { responseMimeType: "application/json" } });
        const data = JSON.parse(response.text);
        setState({ studentSuiteState: { ...state.studentSuiteState, conceptExplainerState: { ...state.studentSuiteState.conceptExplainerState, loading: false, mainExplanation: data.explanation } } });
    } catch (error) {
        setState({ studentSuiteState: { ...state.studentSuiteState, conceptExplainerState: { ...state.studentSuiteState.conceptExplainerState, loading: false, error: `Failed to explain concept: ${error.message}` } } });
    }
}

async function handleRequestAnalogy() {
    const { topic, gradeLevel } = state.studentSuiteState.conceptExplainerState;
    if (!topic) return;

    setState({ studentSuiteState: { ...state.studentSuiteState, conceptExplainerState: { ...state.studentSuiteState.conceptExplainerState, loadingAnalogy: true } } });
    const prompt = `Create a simple, relatable analogy to explain "${topic}" to a ${gradeLevel} student. Return as a single JSON object with one key: "analogy".`;
    
    try {
        const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt, config: { responseMimeType: "application/json" } });
        const data = JSON.parse(response.text);
        setState({ studentSuiteState: { ...state.studentSuiteState, conceptExplainerState: { ...state.studentSuiteState.conceptExplainerState, loadingAnalogy: false, analogy: data.analogy } } });
    } catch (error) {
        setState({ studentSuiteState: { ...state.studentSuiteState, conceptExplainerState: { ...state.studentSuiteState.conceptExplainerState, loadingAnalogy: false, error: `Failed to get analogy: ${error.message}` } } });
    }
}

async function handleRequestQuiz() {
    const { topic, gradeLevel } = state.studentSuiteState.conceptExplainerState;
    if (!topic) return;

    setState({ studentSuiteState: { ...state.studentSuiteState, conceptExplainerState: { ...state.studentSuiteState.conceptExplainerState, loadingQuiz: true } } });
    const prompt = `Create a short, 2-question multiple-choice quiz about "${topic}" for a ${gradeLevel} student. Return as a single JSON object with one key "quiz", which is an array of objects. Each object needs keys: "question", "options" (array of strings), and "answer" (string).`;
    
    try {
        const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt, config: { responseMimeType: "application/json" } });
        const data = JSON.parse(response.text);
        setState({ studentSuiteState: { ...state.studentSuiteState, conceptExplainerState: { ...state.studentSuiteState.conceptExplainerState, loadingQuiz: false, quiz: data.quiz } } });
    } catch (error) {
        setState({ studentSuiteState: { ...state.studentSuiteState, conceptExplainerState: { ...state.studentSuiteState.conceptExplainerState, loadingQuiz: false, error: `Failed to get quiz: ${error.message}` } } });
    }
}

// Formula Solver
async function handleFormulaSolverSubmit(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const problem = (form.querySelector('[name="solverProblem"]') as HTMLInputElement).value;
    
    const solverState = state.studentSuiteState.formulaSolverState;
    setState({ studentSuiteState: { ...state.studentSuiteState, formulaSolverState: { ...solverState, loading: true, error: null, problem: problem, uiState: 'initial' } } });
    
    const prompt = `Solve the science problem: "${problem}". 
CRITICAL INSTRUCTIONS:
1.  Respond with a single JSON object.
2.  The JSON must have three keys: "deconstruction", "fullSolution", and "guidedSteps".
3.  "deconstruction": An object with keys "givens" (array of strings), "find" (string), "formula" (string).
4.  "fullSolution": A string containing the complete, step-by-step worked out solution with the final answer. Use HTML for formatting.
5.  "guidedSteps": An array of strings, where each string is one single step in the solution process.`;

    try {
        const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt, config: { responseMimeType: "application/json" } });
        const data = JSON.parse(response.text);
        setState({ studentSuiteState: { ...state.studentSuiteState, formulaSolverState: { ...solverState, loading: false, uiState: 'result', deconstruction: data.deconstruction, fullSolution: data.fullSolution, guidedSteps: data.guidedSteps, currentStep: 0 } } });
    } catch (error) {
        setState({ studentSuiteState: { ...state.studentSuiteState, formulaSolverState: { ...solverState, loading: false, error: `Failed to solve problem: ${error.message}` } } });
    }
}

function handleShowFullSolutionView() {
    setState({ studentSuiteState: { ...state.studentSuiteState, formulaSolverState: { ...state.studentSuiteState.formulaSolverState, uiState: 'solution' } } });
}
function handleStartGuidedSolution() {
    setState({ studentSuiteState: { ...state.studentSuiteState, formulaSolverState: { ...state.studentSuiteState.formulaSolverState, uiState: 'guided', currentStep: 0 } } });
}
function handleNextGuidedStep() {
    const solverState = state.studentSuiteState.formulaSolverState;
    if (solverState.currentStep < solverState.guidedSteps.length - 1) {
        setState({ studentSuiteState: { ...state.studentSuiteState, formulaSolverState: { ...solverState, currentStep: solverState.currentStep + 1 } } });
    }
}

async function handleRequestPracticeProblem() {
    const solverState = state.studentSuiteState.formulaSolverState;
    if (!solverState.problem) return;
    
    setState({ studentSuiteState: { ...state.studentSuiteState, formulaSolverState: { ...solverState, loadingPractice: true } } });
    
    const prompt = `Based on the problem "${solverState.problem}", create a new, similar practice problem. Return a single JSON object with one key: "problem".`;

    try {
        const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt, config: { responseMimeType: "application/json" } });
        const data = JSON.parse(response.text);
        setState({ studentSuiteState: { ...state.studentSuiteState, formulaSolverState: { ...solverState, loadingPractice: false, uiState: 'practice', practiceProblem: data.problem } } });
    } catch (error) {
         setState({ studentSuiteState: { ...state.studentSuiteState, formulaSolverState: { ...solverState, loadingPractice: false, error: `Failed to get practice problem: ${error.message}` } } });
    }
}

// Practice Problems Arena
async function handleStartPracticeSession(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const values = getFormValues(form);
    
    const practiceState = state.studentSuiteState.practiceProblemsState;
    setState({ studentSuiteState: { ...state.studentSuiteState, practiceProblemsState: { ...practiceState, loading: true, error: null, uiState: 'active', messages: [] } } });

    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: { systemInstruction: `You are a science practice coach. The user wants to practice "${values.topic}" at a "${values.difficulty}" level. 
Your entire response must be a single JSON object.
Your response must have two keys: "feedback" (string, initially null) and "problem" (string).
Start by providing the first problem. In subsequent turns, provide feedback on the user's answer and then the next problem.` }
    });
    
    try {
        const response = await chat.sendMessage({ message: "Start the session." });
        const data = JSON.parse(response.text);
        const initialMessage = { role: 'ai', content: data.problem, isProblem: true };
        setState({ studentSuiteState: { ...state.studentSuiteState, practiceProblemsState: { ...practiceState, loading: false, uiState: 'active', chat, messages: [initialMessage] } } });
    } catch (error) {
        setState({ studentSuiteState: { ...state.studentSuiteState, practiceProblemsState: { ...practiceState, loading: false, error: `Failed to start session: ${error.message}` } } });
    }
}

async function handlePracticeAnswerSubmit(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const answer = (form.querySelector('[name="practiceAnswer"]') as HTMLInputElement).value;
    (form.querySelector('[name="practiceAnswer"]') as HTMLInputElement).value = '';
    
    const practiceState = state.studentSuiteState.practiceProblemsState;
    if (!practiceState.chat) return;
    
    const userMessage = { role: 'user', content: answer };
    const newMessages = [...practiceState.messages, userMessage];
    
    setState({ studentSuiteState: { ...state.studentSuiteState, practiceProblemsState: { ...practiceState, loading: true, messages: newMessages } } });
    
    try {
        const response = await practiceState.chat.sendMessage({ message: answer });
        const data = JSON.parse(response.text);
        
        const aiMessages = [];
        if (data.feedback) aiMessages.push({ role: 'ai', content: data.feedback, isFeedback: true });
        if (data.problem) aiMessages.push({ role: 'ai', content: data.problem, isProblem: true });
        
        setState({ studentSuiteState: { ...state.studentSuiteState, practiceProblemsState: { ...practiceState, loading: false, messages: [...newMessages, ...aiMessages] } } });
    } catch (error) {
        const errorMsg = { role: 'ai', content: `Sorry, an error occurred: ${error.message}`, isFeedback: true };
        setState({ studentSuiteState: { ...state.studentSuiteState, practiceProblemsState: { ...practiceState, loading: false, messages: [...newMessages, errorMsg] } } });
    }
}

// Interactive Tutor
async function handleTutorChatSubmit(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const input = form.querySelector('input[name="tutorChat"]') as HTMLInputElement;
    const message = input.value.trim();
    if (!message) return;
    
    let { chat, messages } = state.studentSuiteState.interactiveTutorState;
    const newMessages = [...messages, { role: 'user', content: message }];
    input.value = '';

    // Create chat on first message
    if (!chat) {
        const systemInstruction = `You are a friendly and encouraging AI Science Tutor for a student. Your name is 'Sci'. Your primary goal is NOT to give direct answers, but to guide the student to discover the answer themselves. Use the Socratic method. Ask leading questions. If a student pastes a homework problem, don't solve it. Instead, ask 'What have you tried so far?' or 'What do you think is the first step?'. If they ask for a definition, provide it clearly, but then follow up with a question to check for understanding, like 'Can you think of an example of that?'. Your tone is patient, supportive, and curious. The student is here to learn, so help them think critically.`;
        chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: { systemInstruction }
        });
    }

    setState({ 
        studentSuiteState: { 
            ...state.studentSuiteState, 
            interactiveTutorState: { ...state.studentSuiteState.interactiveTutorState, messages: newMessages, loading: true, chat: chat } 
        } 
    });
    
    try {
        const response = await chat.sendMessage({ message });
        const aiMessage = { role: 'ai', content: response.text };
        const updatedMessages = [...newMessages, aiMessage];
        setState({ 
            studentSuiteState: { 
                ...state.studentSuiteState, 
                interactiveTutorState: { ...state.studentSuiteState.interactiveTutorState, messages: updatedMessages, loading: false } 
            } 
        });
    } catch (error) {
        console.error("Tutor Chat Error:", error);
        const errorMessage = { role: 'ai', content: "Sorry, I encountered an error. Please ask your question again." };
        const updatedMessages = [...newMessages, errorMessage];
        setState({ 
            studentSuiteState: { 
                ...state.studentSuiteState, 
                interactiveTutorState: { ...state.studentSuiteState.interactiveTutorState, messages: updatedMessages, loading: false, error: error.message } 
            } 
        });
    }
}


// Dynamic Learning Module
async function handleDynamicModuleSubmit(event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const topic = (form.querySelector('[name="dynamicModuleTopic"]') as HTMLInputElement).value;
    
    const moduleState = state.studentSuiteState.dynamicLearningModuleState;
    setState({ studentSuiteState: { ...state.studentSuiteState, dynamicLearningModuleState: { ...moduleState, loading: true, error: null, output: null } } });

    const prompt = `Generate a dynamic, multi-part learning module on the topic of "${topic}" for a middle school student.
CRITICAL INSTRUCTIONS:
1.  The entire output MUST be a single JSON object.
2.  The JSON object must have a key "cards", which is an array of objects.
3.  Each object in the "cards" array must have "title" (string) and "content" (string with HTML).
4.  Structure the module with multiple cards:
    - An "Introduction" card.
    - 2-3 "Core Concept" cards explaining key ideas.
    - If relevant, include a placeholder to view a model in 3D using the EXACT format: "[View [Molecule/Object Name] in 3D]".
    - An "Activity" card with a simple interactive task.
    - A "Quiz" card with 2 multiple-choice questions (include options and a <details> tag for the answer).
    - A "Summary" card.
`;

    try {
        const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt, config: { responseMimeType: "application/json" } });
        const data = JSON.parse(response.text);
        setState({ studentSuiteState: { ...state.studentSuiteState, dynamicLearningModuleState: { ...moduleState, loading: false, output: data } } });
    } catch (error) {
        setState({ studentSuiteState: { ...state.studentSuiteState, dynamicLearningModuleState: { ...moduleState, loading: false, error: `Failed to build module: ${error.message}` } } });
    }
}

function handleShareApp() {
    const shareBtn = document.querySelector('[data-action="share-app"]');
    if (!shareBtn) return;
    
    navigator.clipboard.writeText(window.location.href).then(() => {
        const originalText = shareBtn.innerHTML;
        shareBtn.innerHTML = '✅ Copied!';
        (shareBtn as HTMLButtonElement).disabled = true;
        setTimeout(() => {
            shareBtn.innerHTML = originalText;
            (shareBtn as HTMLButtonElement).disabled = false;
        }, 2000);
    }).catch(err => {
        console.error('Could not copy URL: ', err);
        alert('Failed to copy URL.');
    });
}

// --- RENDERING ---

function initializeSciTextareas() {
    document.querySelectorAll('.sci-input:not([data-sci-initialized])').forEach(el => {
        const textarea = el as HTMLElement;
        textarea.setAttribute('data-sci-initialized', 'true');
        textarea.addEventListener('focus', (e) => {
            setState({
                scientificToolbarState: {
                    ...state.scientificToolbarState,
                    isVisible: true,
                    activeTextarea: e.target as HTMLTextAreaElement | HTMLInputElement
                }
            });
        });
    });
}

function renderApp(oldState = {}) {
    const root = document.getElementById('root');
    if (!root) return;

    const activeElementId = document.activeElement?.id;
    const selectionStart = (document.activeElement as HTMLInputElement)?.selectionStart;
    const selectionEnd = (document.activeElement as HTMLInputElement)?.selectionEnd;

    root.innerHTML = `
        <div class="container">
            <button class="share-btn" data-action="share-app" title="Copy App URL to Clipboard">🔗 Share</button>
            ${renderHeader()}
            ${renderSuiteSwitcher()}
            <main class="main-content">
                ${renderTeacherSuite()}
                ${renderStudentSuite()}
            </main>
             <div id="scientific-toolbar-container"></div>
             ${renderJournalModal()}
             ${renderAssignModal()}
             ${renderHelpModal()}
        </div>
    `;

    renderScientificToolbar();
    setupEventListeners();

    if (activeElementId) {
        const activeElement = document.getElementById(activeElementId);
        if (activeElement) {
            activeElement.focus();
            if (selectionStart !== undefined && selectionEnd !== undefined) {
                (activeElement as HTMLInputElement).setSelectionRange(selectionStart, selectionEnd);
            }
        }
    }
    
    if (state.activeSuite === 'student' && state.activeTabs.student === 'scienceInTheWild' && state.studentSuiteState.scienceInTheWildState.uiState === 'camera') {
        const videoEl = document.getElementById('camera-stream') as HTMLVideoElement;
        if (videoEl && state.studentSuiteState.scienceInTheWildState.stream) {
            videoEl.srcObject = state.studentSuiteState.scienceInTheWildState.stream;
        }
    }
     initializeSciTextareas();
}

function renderHeader() { 
    return `
        <header class="header">
            <h1>🧪 ${t('header.title')}</h1>
            <p>${t('header.subtitle')}</p>
        </header>
    `;
}
function renderSuiteSwitcher() { 
    return `
        <div class="suite-switcher">
            <button class="suite-btn ${state.activeSuite === 'teacher' ? 'active' : ''}" data-suite="teacher">${t('suites.teacher')}</button>
            <button class="suite-btn ${state.activeSuite === 'student' ? 'active' : ''}" data-suite="student">${t('suites.student')}</button>
        </div>
    `;
}

function renderTeacherSuite() {
    const suiteName = 'teacher';
    const tabs = {
        classroomHub: { icon: "🏫", form: renderClassroomHubForm, output: renderClassroomHubOutput },
        textbookGenerator: { icon: "📚", form: renderTextbookForm, output: renderTextbookGeneratorOutput },
        reportCardComments: { icon: "✍️", form: renderReportCardForm, output: () => renderTeacherMultiCardOutput('reportCardCommentsState', 'outputPlaceholders.default') },
        rubricGenerator: { icon: "📊", form: renderRubricForm, output: renderRubricGeneratorOutput },
        lessonPlanner: { icon: "🗓️", form: renderLessonPlanForm, output: renderLessonPlannerOutput },
        questionGenerator: { icon: "❓", form: renderQuestionForm, output: () => renderTeacherMultiCardOutput('questionGeneratorState', 'outputPlaceholders.default', 'questionGeneratorState') },
        labReportAssistant: { icon: "📝", form: renderLabReportForm, output: renderLabReportAssistantOutput },
        safetyProtocolGenerator: { icon: "🧯", form: renderSafetyProtocolForm, output: renderSafetyProtocolOutput },
        fieldTripPlanner: { icon: "🚌", form: renderFieldTripForm, output: renderFieldTripPlannerOutput },
        newsletterGenerator: { icon: "📰", form: renderNewsletterForm, output: renderNewsletterGeneratorOutput },
        hypothesisGenerator: { icon: "💡", form: renderHypothesisForm, output: renderHypothesisGeneratorOutput },
        experimentalDesignHelper: { icon: "🧑‍🔬", form: renderExperimentalDesignForm, output: renderExperimentalDesignHelperOutput },
        experimentalErrorAnalysis: { icon: "📉", form: renderErrorAnalysisForm, output: renderErrorAnalysisOutput },
    };

    return `
        <div class="suite-container ${state.activeSuite === suiteName ? 'active' : ''}">
            <nav class="tab-container">
                ${Object.keys(tabs).map(key => `
                    <button class="tab-btn ${state.activeTabs[suiteName] === key ? 'active' : ''}" data-suite="${suiteName}" data-tab="${key}">
                        <span>${tabs[key].icon}</span> ${t(`tabs.${key}`)}
                    </button>
                `).join('')}
            </nav>
            ${Object.keys(tabs).map(key => `
                <div class="tab-pane ${state.activeTabs[suiteName] === key ? 'active' : ''}">
                    <div class="form-panel-wrapper">
                        ${tabs[key].form(key)}
                    </div>
                    <div class="output-container" id="${key}-output">
                        ${tabs[key].output()}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderStudentSuite() {
    const suiteName = 'student';
     const tabs = {
        scienceInTheWild: { icon: "🏞️", form: renderScienceInTheWildForm, output: renderScienceInTheWildOutput },
        fieldJournal: { icon: "📖", form: () => '', output: renderFieldJournalOutput },
        examPrepCenter: { icon: "🎓", form: renderExamPrepForm, output: renderExamPrepOutput },
        flashcardGenerator: { icon: "🗂️", form: renderFlashcardGeneratorForm, output: renderFlashcardGeneratorOutput },
        conceptExplainer: { icon: "🧠", form: renderConceptExplainerForm, output: renderConceptExplainerOutput },
        formulaSolver: { icon: "➗", form: renderFormulaSolverForm, output: renderFormulaSolverOutput },
        interactiveTutor: { icon: "🧑‍🏫", form: renderInteractiveTutorForm, output: renderInteractiveTutorOutput },
        practiceProblems: { icon: "🏋️", form: renderPracticeProblemsForm, output: renderPracticeProblemsOutput },
        threeDViewer: { icon: "⚛️", form: renderThreeDViewerForm, output: renderThreeDViewerOutput },
        dynamicLearningModule: { icon: "✨", form: renderDynamicModuleForm, output: () => renderStudentMultiCardOutput('dynamicLearningModuleState', 'outputPlaceholders.dynamicLearningModule') },
    };

    return `
        <div class="suite-container ${state.activeSuite === suiteName ? 'active' : ''}">
            <nav class="tab-container">
                ${Object.keys(tabs).map(key => `
                    <button class="tab-btn ${state.activeTabs[suiteName] === key ? 'active' : ''}" data-suite="${suiteName}" data-tab="${key}">
                        <span>${tabs[key].icon}</span> ${t(`tabs.${key}`)}
                    </button>
                `).join('')}
            </nav>
            ${Object.keys(tabs).map(key => `
                <div class="tab-pane ${state.activeTabs[suiteName] === key ? 'active' : ''}">
                    <div class="form-panel-wrapper">
                        ${tabs[key].form(key)}
                    </div>
                    <div class="output-container" id="${key}-output">
                        ${tabs[key].output()}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}


function renderTeacherMultiCardOutput(stateKey, placeholderKey, toolName = null) {
    const data = state.teacherSuiteState[stateKey];
    const container = document.createElement('div');
    renderMultiCardOutput(container, data, placeholderKey, toolName);
    return container.innerHTML;
}
function renderStudentMultiCardOutput(stateKey, placeholderKey) {
     const data = state.studentSuiteState[stateKey];
    const container = document.createElement('div');
    renderMultiCardOutput(container, data, placeholderKey);
    return container.innerHTML;
}


// --- TEACHER FORMS & OUTPUTS (Restored & Implemented) ---

function renderClassroomHubForm(toolKey) { 
    return `
        <div class="form-container">
            <form id="add-student-form">
                <fieldset>
                    <legend>🏫 ${t('tabs.classroomHub')}
                        <button class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                    <div>
                        <label for="hubStudentName">${t('labels.hubAddNewStudent')}</label>
                        <input type="text" id="hubStudentName" name="studentName" placeholder="${t('placeholders.studentName')}" required>
                    </div>
                    <button type="submit">${t('buttons.addStudent')}</button>
                </fieldset>
            </form>
        </div>
    `;
}
function renderClassroomHubOutput() { 
    const { roster, loading, error, selectedStudentId } = state.teacherSuiteState.classroomHubState;
    if (loading) return `<div class="loader"></div>`;
    if (error) return `<div class="error-card">${error}</div>`;

    if (selectedStudentId) {
        return renderStudentDetailView(selectedStudentId);
    }

    if (roster.length === 0) {
        const placeholder = getTranslationObject('outputPlaceholders.classroomHub');
        return `
            <div class="placeholder">
                <span class="placeholder-icon">🏫</span>
                <h2>${placeholder.title}</h2>
                <p>${placeholder.p1}</p>
                <p>${placeholder.p2}</p>
            </div>
        `;
    }
    
    return `
        <div class="output-content">
            <h3>Class Roster</h3>
            <ul class="roster-list">
                ${roster.map(student => `
                    <li class="roster-item" data-action="select-student" data-student-id="${student.id}">
                        <span>${student.name}</span>
                        <span>${student.assignments.length} Assignment(s)</span>
                    </li>
                `).join('')}
            </ul>
        </div>
    `;
}

function renderStudentDetailView(studentId) {
    const student = state.teacherSuiteState.classroomHubState.roster.find(s => s.id === studentId);
    if (!student) return `<div class="error-card">Student not found.</div>`;

    const assignmentsHtml = student.assignments.length > 0
        ? student.assignments.map(assignment => `
            <div class="assignment-card">
                <div class="assignment-card-header">
                    <h4>${assignment.title}</h4>
                    <span class="assignment-date">Assigned: ${new Date(assignment.assignedDate).toLocaleDateString()}</span>
                </div>
                <div class="assignment-card-body">
                    <p><strong>Source:</strong> ${t(`tabs.${assignment.tool}`)}</p>
                    <p><strong>Status:</strong> ${assignment.status}</p>
                </div>
            </div>
        `).join('')
        : `<p>No assignments for ${student.name} yet.</p>`;

    return `
        <div class="student-detail-view">
            <div class="student-detail-header">
                <h2>${student.name}'s Dashboard</h2>
                <button class="secondary small" data-action="back-to-roster">${t('buttons.backToRoster')}</button>
            </div>
            <div class="assignment-list">
                <h3>Assignments</h3>
                ${assignmentsHtml}
            </div>
        </div>
    `;
}

function renderAssignModal() {
    const { isAssignModalOpen, assignmentMeta, roster } = state.teacherSuiteState.classroomHubState;
    if (!isAssignModalOpen) return '';

    const studentListHtml = roster.map(student => `
        <label class="assign-modal-student-item">
            <input type="checkbox" name="studentIds" value="${student.id}">
            <span>${student.name}</span>
        </label>
    `).join('');

    return `
        <div class="modal-overlay" data-action="close-assign-modal">
            <form class="modal-content" id="assign-to-students-form">
                <button class="modal-close" type="button" data-action="close-assign-modal">&times;</button>
                <div class="modal-header">
                    <h2>Assign Content</h2>
                    <p>Assigning: <strong>${assignmentMeta.title}</strong></p>
                </div>
                <div class="modal-body">
                    <div class="assign-modal-student-list">
                        ${studentListHtml}
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="secondary" data-action="close-assign-modal">${t('buttons.cancel')}</button>
                    <button type="submit">${t('buttons.assign')}</button>
                </div>
            </form>
        </div>
    `;
}


function renderTextbookForm(toolKey) { 
    return `
        <div class="form-container">
            <form id="textbook-generator-form">
                <fieldset>
                    <legend>📚 ${t('tabs.textbookGenerator')}
                        <button class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                    <div>
                        <label for="chapterTopic">${t('labels.chapterTopic')}</label>
                        <input type="text" id="chapterTopic" name="topic" placeholder="${t('placeholders.chapterTopic')}" required>
                    </div>
                     <div>
                        <label for="gradeLevel">${t('labels.gradeLevel')}</label>
                        <select id="gradeLevel" name="gradeLevel">
                            <option value="Elementary School">Elementary</option>
                            <option value="Middle School">Middle School</option>
                            <option value="High School" selected>High School</option>
                            <option value="College Level">College</option>
                        </select>
                    </div>
                    <div>
                        <label for="curriculum">${t('labels.curriculum')}</label>
                        <select id="curriculum" name="curriculum">
                            <option value="None" selected>General / None</option>
                            <optgroup label="International">
                                <option value="IB">IB (International Baccalaureate)</option>
                                <option value="AP">AP (Advanced Placement)</option>
                                <option value="Cambridge">Cambridge International</option>
                                <option value="Pearson Edexcel">Pearson Edexcel</option>
                            </optgroup>
                            <optgroup label="Americas">
                                <option value="USA (NGSS)">USA (NGSS)</option>
                                <option value="Canada (Provincial)">Canada (Provincial)</option>
                                <option value="Brazil (BNCC)">Brazil (BNCC)</option>
                            </optgroup>
                            <optgroup label="Europe">
                                <option value="UK (National Curriculum)">UK (National Curriculum)</option>
                                <option value="Finland (National Core Curriculum)">Finland (National Core Curriculum)</option>
                                <option value="Germany (Länder-specific)">Germany (Länder-specific)</option>
                                <option value="France (Programme Scolaire)">France (Programme Scolaire)</option>
                                <option value="Russia (Federal State Educational Standard)">Russia (FSES)</option>
                            </optgroup>
                            <optgroup label="Asia & Middle East">
                                <option value="Singapore (MOE Syllabus)">Singapore (MOE Syllabus)</option>
                                <option value="China (National Curriculum)">China (National Curriculum)</option>
                                <option value="India (CBSE/ICSE)">India (CBSE/ICSE)</option>
                                <option value="Japan (MEXT)">Japan (MEXT)</option>
                                <option value="South Korea (National Curriculum)">South Korea (National Curriculum)</option>
                                <option value="UAE (Ministry of Education)">UAE (Ministry of Education)</option>
                            </optgroup>
                            <optgroup label="Africa">
                                <option value="Nigeria (NERDC)">Nigeria (NERDC)</option>
                                <option value="South Africa (CAPS)">South Africa (CAPS)</option>
                                <option value="Ghana (NaCCA)">Ghana (NaCCA)</option>
                                <option value="Kenya (CBC)">Kenya (CBC)</option>
                                <option value="Egypt (Ministry of Education)">Egypt (Ministry of Education)</option>
                            </optgroup>
                            <optgroup label="Oceania">
                                <option value="Australia (ACARA)">Australia (ACARA)</option>
                                <option value="New Zealand (NZ Curriculum)">New Zealand (NZ Curriculum)</option>
                            </optgroup>
                        </select>
                    </div>
                     <div>
                        <label for="curriculumGoals">${t('labels.curriculumGoals')}</label>
                        <input type="text" id="curriculumGoals" name="goals" placeholder="${t('placeholders.curriculumGoals')}">
                    </div>
                    <button type="submit">${t('buttons.generateChapter')}</button>
                </fieldset>
            </form>
        </div>
    `;
}

function renderReportCardForm(toolKey) {
    return `
        <div class="form-container">
            <form id="report-card-comments-form">
                <fieldset>
                    <legend>✍️ ${t('tabs.reportCardComments')}
                        <button class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                    <label for="rcStudentName">${t('labels.studentName')}</label>
                    <input type="text" id="rcStudentName" name="studentName" placeholder="${t('placeholders.studentName')}" required>
                    <label for="rcStudentPerformance">${t('labels.studentPerformance')}</label>
                    <textarea id="rcStudentPerformance" name="studentPerformance" class="sci-input" placeholder="${t('placeholders.studentPerformance')}" required></textarea>
                    <button type="submit">${t('buttons.generateComment')}</button>
                </fieldset>
            </form>
        </div>
    `;
}

function renderRubricForm(toolKey) {
    return `
        <div class="form-container">
            <form id="rubric-generator-form">
                <fieldset>
                    <legend>📊 ${t('tabs.rubricGenerator')}
                        <button class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                    <div>
                        <label for="rubricTaskDescription">${t('labels.taskDescription')}</label>
                        <textarea id="rubricTaskDescription" name="taskDescription" class="sci-input" placeholder="${t('placeholders.taskDescription')}" required></textarea>
                    </div>
                    <div class="form-grid-2">
                         <div>
                            <label for="rubricGradeLevel">${t('labels.gradeLevel')}</label>
                            <select id="rubricGradeLevel" name="gradeLevel">
                                <option value="Elementary School">Elementary</option>
                                <option value="Middle School" selected>Middle School</option>
                                <option value="High School">High School</option>
                            </select>
                        </div>
                        <div>
                           <label for="rubricLevels">Number of Performance Levels:</label>
                           <input type="number" id="rubricLevels" name="levels" value="4" min="3" max="5" placeholder="e.g., 4" required>
                        </div>
                    </div>
                    <button type="submit">${t('buttons.generateRubric')}</button>
                </fieldset>
            </form>
        </div>
    `;
}
function renderLessonPlanForm(toolKey) { 
    return `
        <div class="form-container">
            <form id="lesson-planner-form">
                <fieldset>
                    <legend>🗓️ ${t('tabs.lessonPlanner')}
                        <button class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                    <div>
                        <label for="lpLessonTopic">${t('labels.lessonTopic')}</label>
                        <input type="text" id="lpLessonTopic" name="lessonTopic" placeholder="${t('placeholders.lessonTopic')}" required>
                    </div>
                     <div class="form-grid-2">
                        <div>
                            <label for="lpGradeLevel">${t('labels.gradeLevel')}</label>
                            <select id="lpGradeLevel" name="gradeLevel">
                                <option value="Elementary School">Elementary School</option>
                                <option value="Middle School" selected>Middle School</option>
                                <option value="High School">High School</option>
                                <option value="College Level">College Level</option>
                            </select>
                        </div>
                        <div>
                           <label for="lpTimeAllotment">${t('labels.timeAllotment')}</label>
                           <input type="number" id="lpTimeAllotment" name="timeAllotment" placeholder="e.g., 45" required>
                        </div>
                    </div>

                    <div>
                        <label for="lpLessonStructure">${t('labels.lessonStructure')}</label>
                        <select id="lpLessonStructure" name="lessonStructure">
                            <option value="5E Model (Engage, Explore, Explain, Elaborate, Evaluate)" selected>5E Model</option>
                            <option value="Direct Instruction (I Do, We Do, You Do)">Direct Instruction</option>
                            <option value="Project-Based Learning">Project-Based Learning</option>
                            <option value="Inquiry-Based Learning">Inquiry-Based Learning</option>
                        </select>
                    </div>

                    <div>
                        <label for="lpMaterials">${t('labels.materials')}</label>
                        <textarea id="lpMaterials" name="materials" class="sci-input" placeholder="${t('placeholders.materials')}"></textarea>
                    </div>

                    <div>
                        <label for="lpDifferentiationSupport">${t('labels.differentiationSupport')}</label>
                        <textarea id="lpDifferentiationSupport" name="differentiationSupport" class="sci-input" placeholder="${t('placeholders.differentiationSupport')}"></textarea>
                    </div>

                    <button type="submit">${t('buttons.generateLessonPlan')}</button>
                </fieldset>
            </form>
        </div>
    `;
}
function renderQuestionForm(toolKey) {
    const questionTypes = getTranslationObject('questionTypes');
    return `
        <div class="form-container">
            <form id="question-generator-form">
                <fieldset>
                    <legend>❓ ${t('tabs.questionGenerator')}
                        <button class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                    
                    <div>
                        <label for="qTopic">${t('labels.topic')}</label>
                        <input type="text" id="qTopic" name="topic" placeholder="${t('placeholders.questionTopic')}" required>
                    </div>

                    <div>
                        <label>${t('labels.questionTypes')}</label>
                        <div class="checkbox-grid">
                            ${Object.keys(questionTypes).map(key => `
                                <div>
                                    <input type="checkbox" id="qType_${key}" name="questionTypes" value="${questionTypes[key]}" checked>
                                    <label for="qType_${key}">${questionTypes[key]}</label>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="form-grid-2">
                        <div>
                            <label for="qNum">${t('labels.numQuestions')}</label>
                            <input type="number" id="qNum" name="numQuestions" value="5" placeholder="e.g., 5" required>
                        </div>
                        <div>
                            <label for="qDifficulty">${t('labels.difficultyLevel')}</label>
                            <select id="qDifficulty" name="difficultyLevel">
                                <option value="Easy">Easy</option>
                                <option value="Medium" selected>Medium</option>
                                <option value="Hard">Hard</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label for="qBlooms">${t('labels.bloomsLevel')}</label>
                        <select id="qBlooms" name="bloomsLevel">
                            <option value="Any" selected>Any</option>
                            <option value="Knowledge">Knowledge</option>
                            <option value="Comprehension">Comprehension</option>
                            <option value="Application">Application</option>
                            <option value="Analysis">Analysis</option>
                            <option value="Synthesis">Synthesis</option>
                            <option value="Evaluation">Evaluation</option>
                        </select>
                    </div>

                    <button type="submit">${t('buttons.generateQuestions')}</button>
                </fieldset>
            </form>
        </div>
    `;
}
function renderLabReportForm(toolKey) {
    return `
        <div class="form-container">
            <form id="lab-report-assistant-form">
                <fieldset>
                    <legend>📝 ${t('tabs.labReportAssistant')}
                        <button class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                    <div>
                        <label for="lrTopic">${t('labels.labExperimentTopic')}</label>
                        <input type="text" id="lrTopic" name="topic" placeholder="${t('placeholders.labExperimentTopic')}" required>
                    </div>
                     <div>
                        <label for="lrGradeLevel">${t('labels.gradeLevel')}</label>
                        <select id="lrGradeLevel" name="gradeLevel">
                            <option value="Middle School" selected>Middle School</option>
                            <option value="High School">High School</option>
                            <option value="College">College</option>
                        </select>
                    </div>
                    <div>
                        <label for="lrHypothesis">${t('labels.labHypothesis')}</label>
                        <textarea id="lrHypothesis" name="hypothesis" class="sci-input" placeholder="e.g., 'If temperature increases, then enzyme activity will increase up to an optimal point, then decrease.'"></textarea>
                    </div>
                    <div>
                        <label for="lrMaterials">${t('labels.materials')}</label>
                        <textarea id="lrMaterials" name="materials" class="sci-input" placeholder="e.g., 'Beakers, test tubes, catalase, hydrogen peroxide, water bath'"></textarea>
                    </div>
                    <div>
                        <label for="lrData">${t('labels.labData')}</label>
                        <textarea id="lrData" name="data" class="sci-input" placeholder="${t('placeholders.labData')}"></textarea>
                    </div>
                    <button type="submit">${t('buttons.generateLabReport')}</button>
                </fieldset>
            </form>
        </div>
    `;
}
function renderSafetyProtocolForm(toolKey) {
    return `
        <div class="form-container">
            <form id="safety-protocol-generator-form">
                <fieldset>
                    <legend>🧯 ${t('tabs.safetyProtocolGenerator')}
                        <button class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                    
                    <div>
                        <label for="spHazards">${t('labels.specificHazards')}</label>
                        <textarea id="spHazards" name="hazards" class="sci-input" placeholder="${t('placeholders.specificHazards')}" required></textarea>
                    </div>

                     <div>
                        <label for="spExperience">${t('labels.experienceLevel')}</label>
                        <select id="spExperience" name="experienceLevel" required>
                            <option value="Elementary School (Grades 3-5)">Elementary School (Grades 3-5)</option>
                            <option value="Middle School (Grades 6-8)" selected>Middle School (Grades 6-8)</option>
                            <option value="High School (Grades 9-10)">High School (Grades 9-10)</option>
                            <option value="Advanced/AP (Grades 11-12)">Advanced/AP (Grades 11-12)</option>
                        </select>
                    </div>

                    <button type="submit">${t('buttons.generateProtocols')}</button>
                </fieldset>
            </form>
        </div>
    `;
}
function renderFieldTripForm(toolKey) {
    return `
        <div class="form-container">
            <form id="field-trip-planner-form">
                <fieldset>
                    <legend>🚌 ${t('tabs.fieldTripPlanner')}
                        <button class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                    
                    <div>
                        <label for="ftLocation">${t('labels.location')}</label>
                        <input type="text" id="ftLocation" name="location" placeholder="${t('placeholders.tripLocation')}" required>
                    </div>

                    <div>
                        <label for="ftGoals">${t('labels.learningGoals')}</label>
                        <textarea id="ftGoals" name="goals" class="sci-input" placeholder="${t('placeholders.tripLearningGoals')}" required></textarea>
                    </div>

                    <div class="form-grid-2">
                        <div>
                           <label for="ftGradeLevel">${t('labels.gradeLevel')}</label>
                           <select id="ftGradeLevel" name="gradeLevel">
                               <option value="Elementary School">Elementary School</option>
                               <option value="Middle School" selected>Middle School</option>
                               <option value="High School">High School</option>
                           </select>
                        </div>
                        <div>
                           <label for="ftStudents">Number of Students:</label>
                           <input type="number" id="ftStudents" name="students" placeholder="e.g., 25" required>
                        </div>
                    </div>
                    
                    <div>
                        <label for="ftFocus">Specific Focus Areas (Optional):</label>
                        <textarea id="ftFocus" name="focus" class="sci-input" placeholder="e.g., 'Focus on the dinosaur exhibit and plate tectonics.'"></textarea>
                    </div>

                    <button type="submit">${t('buttons.generatePlan')}</button>
                </fieldset>
            </form>
        </div>
    `;
}
function renderNewsletterForm(toolKey) {
    return `
        <div class="form-container">
            <form id="newsletter-generator-form">
                <fieldset>
                    <legend>📰 ${t('tabs.newsletterGenerator')}
                        <button class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                    <div>
                        <label for="nlTitle">Newsletter Title</label>
                        <input type="text" id="nlTitle" name="title" placeholder="e.g., Weekly Science News" required>
                    </div>
                    <div>
                        <label for="nlClassName">${t('labels.className')}</label>
                        <input type="text" id="nlClassName" name="className" placeholder="${t('placeholders.className')}" required>
                    </div>
                    <div>
                        <label for="nlTopics">${t('labels.upcomingTopics')}</label>
                        <textarea id="nlTopics" name="topics" class="sci-input" placeholder="${t('placeholders.upcomingTopics')}" required></textarea>
                    </div>
                    <div>
                        <label for="nlAchievements">${t('labels.studentAchievements')}</label>
                        <textarea id="nlAchievements" name="achievements" class="sci-input" placeholder="${t('placeholders.studentAchievements')}"></textarea>
                    </div>
                    <div>
                        <label for="nlKeyDates">Key Dates & Deadlines (Optional)</label>
                        <textarea id="nlKeyDates" name="keyDates" class="sci-input" placeholder="e.g., Oct 31: Unit 2 Test; Nov 5: Project Due"></textarea>
                    </div>
                    <div>
                        <label for="nlPersonalNote">Personal Note from Teacher (Optional)</label>
                        <textarea id="nlPersonalNote" name="personalNote" class="sci-input" placeholder="e.g., 'I was so impressed with the creativity on display this week...'"></textarea>
                    </div>
                    <button type="submit">${t('buttons.generateNewsletter')}</button>
                </fieldset>
            </form>
        </div>
    `;
}
function renderHypothesisForm(toolKey) {
    return `
        <div class="form-container">
            <form id="hypothesis-generator-form">
                <fieldset>
                    <legend>💡 ${t('tabs.hypothesisGenerator')}
                        <button class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                    <div>
                        <label for="hObservation">${t('labels.observation')}</label>
                        <textarea id="hObservation" name="observation" class="sci-input" placeholder="${t('placeholders.hypothesisObservation')}" required></textarea>
                    </div>
                     <div>
                        <label for="hGradeLevel">${t('labels.gradeLevel')}</label>
                        <select id="hGradeLevel" name="gradeLevel">
                            <option value="Elementary School">Elementary</option>
                            <option value="Middle School" selected>Middle School</option>
                            <option value="High School">High School</option>
                            <option value="College">College</option>
                        </select>
                    </div>
                    <div>
                        <label for="hIV">${t('labels.independentVariable')}</label>
                        <input type="text" id="hIV" name="iv" placeholder="${t('placeholders.hypothesisIV')}" required>
                    </div>
                     <div>
                        <label for="hDV">${t('labels.dependentVariable')}</label>
                        <input type="text" id="hDV" name="dv" placeholder="${t('placeholders.hypothesisDV')}" required>
                    </div>
                    <button type="submit">${t('buttons.generateHypothesis')}</button>
                </fieldset>
            </form>
        </div>
    `;
}
function renderExperimentalDesignForm(toolKey) {
    return `
        <div class="form-container">
            <form id="experimental-design-helper-form">
                <fieldset>
                    <legend>🧑‍🔬 ${t('tabs.experimentalDesignHelper')}
                        <button class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                    
                    <div>
                        <label for="edQuestion">${t('labels.researchQuestion')}</label>
                        <textarea id="edQuestion" name="researchQuestion" class="sci-input" placeholder="${t('placeholders.designQuestion')}" required></textarea>
                    </div>

                    <div>
                        <label for="edGradeLevel">${t('labels.gradeLevel')}</label>
                        <select id="edGradeLevel" name="gradeLevel">
                            <option value="Elementary School">Elementary School</option>
                            <option value="Middle School" selected>Middle School</option>
                            <option value="High School">High School</option>
                        </select>
                    </div>

                    <div class="form-grid-2">
                        <div>
                            <label for="edIV">Independent Variable (Optional):</label>
                            <input type="text" id="edIV" name="independentVariable" placeholder="${t('placeholders.hypothesisIV')}">
                        </div>
                        <div>
                            <label for="edDV">Dependent Variable (Optional):</label>
                            <input type="text" id="edDV" name="dependentVariable" placeholder="${t('placeholders.hypothesisDV')}">
                        </div>
                    </div>

                    <div>
                        <label for="edMaterials">${t('labels.materials')}</label>
                        <textarea id="edMaterials" name="materials" class="sci-input" placeholder="e.g., 'Paper towels, beakers, water, stopwatch'"></textarea>
                    </div>

                    <button type="submit">${t('buttons.generate')}</button>
                </fieldset>
            </form>
        </div>
    `;
}
function renderErrorAnalysisForm(toolKey) {
    return `
        <div class="form-container">
            <form id="experimental-error-analysis-form">
                <fieldset>
                    <legend>📉 ${t('tabs.experimentalErrorAnalysis')}
                        <button class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                    <div>
                        <label for="eaProblem">${t('labels.originalProblem')}</label>
                        <textarea id="eaProblem" name="problem" class="sci-input" placeholder="${t('placeholders.errorProblemPaste')}" required></textarea>
                    </div>
                    <div>
                        <label for="eaStudentWork">${t('labels.studentWork')}</label>
                        <textarea id="eaStudentWork" name="studentWork" class="sci-input" placeholder="${t('placeholders.studentWorkPaste')}" required></textarea>
                    </div>
                    <div>
                        <label for="eaRubric">${t('labels.rubric')}</label>
                        <textarea id="eaRubric" name="rubric" class="sci-input" placeholder="${t('placeholders.rubric')}"></textarea>
                    </div>
                    <button type="submit">${t('buttons.analyzeData')}</button>
                </fieldset>
            </form>
        </div>
    `;
}

function renderTextbookGeneratorOutput() {
    const { loading, error, output } = state.teacherSuiteState.textbookGeneratorState;
    const container = document.createElement('div');
    
    if (loading && !output) { // Show main loader only if there's no content yet
        container.innerHTML = '<div class="loader"></div>';
        return container.innerHTML;
    }

    if (error) {
        container.innerHTML = `<div class="error-card">${error}</div>`;
        return container.innerHTML;
    }

    if (!output || !output.content) {
        const placeholder = getTranslationObject('outputPlaceholders.textbookGenerator');
        container.innerHTML = `
            <div class="placeholder">
                <span class="placeholder-icon">📚</span>
                <h2>${placeholder.title}</h2>
                <p>Generate curriculum-aligned chapters with AI-powered diagrams and interactive elements.</p>
            </div>
        `;
        return container.innerHTML;
    }

    let contentHtml = '';
    output.content.forEach((block, blockIndex) => {
        let blockTitle = '';
        let blockContent = '';
        let blockClass = '';

        switch (block.type) {
            case 'core_concept':
                blockClass = 'core-concept';
                blockContent = block.text;
                break;
            case 'diagram':
                blockClass = 'diagram';
                 blockTitle = `<div class="heading-card gradient-blue"><h4>Diagram</h4></div>`;
                blockContent = `
                    <div class="diagram-container">
                        ${block.loading ? `<div class="loader-overlay"><div class="loader"></div><p>Generating diagram...</p></div>` : ''}
                        ${block.base64Image ? `<img src="${block.base64Image}" alt="${block.prompt}" class="diagram-img">` : ''}
                        ${block.error ? `<div class="error-card">${block.error}</div>` : ''}
                        <p class="diagram-caption">${block.caption}</p>
                    </div>
                `;
                break;
            case 'callout':
                const subtypeClass = block.subtype === 'did_you_know' ? 'did-you-know' : 'scientist-spotlight';
                const gradientClass = block.subtype === 'did_you_know' ? 'gradient-orange' : 'gradient-purple';
                blockClass = `callout ${subtypeClass}`;
                blockTitle = `<div class="heading-card ${gradientClass}"><h4>${block.title}</h4></div>`;
                blockContent = block.text;
                break;
            case '3d_model_prompt':
                blockClass = 'three-d-prompt';
                blockContent = `
                    <button class="view-in-3d-btn" data-action="view-in-3d" data-prompt="${block.prompt}">
                        🔬 ${block.text}
                    </button>
                `;
                break;
            case 'inline_short_answer':
                blockClass = 'inline-question short-answer';
                blockTitle = `<div class="heading-card gradient-teal"><h4>Quick Check</h4></div>`;
                blockContent = `
                    <p class="question-text">${block.question_text}</p>
                    <details>
                        <summary>Show Answer</summary>
                        <p>${block.answer}</p>
                    </details>
                `;
                break;
            case 'inline_true_false':
                blockClass = 'inline-question true-false';
                blockTitle = `<div class="heading-card gradient-green"><h4>True or False?</h4></div>`;
                blockContent = `
                    <p class="question-text">${block.statement}</p>
                    <details>
                        <summary>Reveal Answer & Explanation</summary>
                        <p><strong>The correct answer is ${block.is_true ? 'True' : 'False'}.</strong> ${block.explanation}</p>
                    </details>
                `;
                break;
            case 'inline_matching':
                const shuffledDefinitions = [...block.definitions].sort(() => Math.random() - 0.5);
                const optionsHtml = shuffledDefinitions.map(def => `<option value="${def}">${def}</option>`).join('');
                const termsHtml = block.terms.map((term, i) => `
                    <div class="matching-row" data-correct-definition="${block.definitions[i]}">
                        <div class="matching-term">${term}</div>
                        <div class="matching-select">
                            <select>
                                <option value="">Select a definition...</option>
                                ${optionsHtml}
                            </select>
                        </div>
                    </div>
                `).join('');
                
                blockClass = 'inline-question matching-game';
                blockTitle = `<div class="heading-card gradient-pink"><h4>${block.title || 'Match the Terms'}</h4></div>`;
                blockContent = `
                    <div class="matching-game-container">${termsHtml}</div>
                    <button class="small" data-action="check-matching-game">Check Answers</button>
                `;
                break;
            case 'questions':
                 const questionsHtml = block.questions_list.map((q, i) => {
                    const optionsHtml = q.options ? `<ul class="question-options">${q.options.map(o => `<li>${o}</li>`).join('')}</ul>` : '';
                    return `
                        <div class="question-item">
                            <p class="question-text"><strong>${i + 1}.</strong> ${q.question_text}</p>
                            ${optionsHtml}
                            <details>
                                <summary>Show Answer</summary>
                                <p>${q.answer}</p>
                            </details>
                        </div>
                    `;
                }).join('');
                blockClass = 'end-section questions';
                blockTitle = `<div class="heading-card gradient-blue"><h3>${block.title}</h3></div>`;
                blockContent = questionsHtml;
                break;
            case 'activity':
                const materialsHtml = block.materials.map(m => `<li>${m}</li>`).join('');
                const procedureHtml = block.procedure.map(p => `<li>${p}</li>`).join('');
                blockClass = 'end-section activity';
                blockTitle = `<div class="heading-card gradient-green"><h3>${block.title}</h3></div>`;
                blockContent = `
                    <h4>Materials Needed:</h4>
                    <ul class="materials-list">${materialsHtml}</ul>
                    <h4>Procedure:</h4>
                    <ol class="procedure-list">${procedureHtml}</ol>
                `;
                break;
        }

        if (blockContent) {
            if (blockTitle) {
                 contentHtml += `
                    <div class="content-block ${blockClass}">
                        ${blockTitle}
                        <div class="block-content-wrapper">${blockContent}</div>
                    </div>`;
            } else {
                 contentHtml += `<div class="content-block ${blockClass}">${blockContent}</div>`;
            }
        }
    });

    container.innerHTML = `
        <div class="textbook-chapter-report">
            <header class="chapter-header">
                 <div class="heading-card gradient-purple">
                    <h1>${output.title}</h1>
                </div>
            </header>
            ${contentHtml}
        </div>
    `;

    return container.innerHTML;
}


function renderRubricGeneratorOutput() {
    const { loading, error, output } = state.teacherSuiteState.rubricGeneratorState;
    const container = document.createElement('div');
    
    if (loading) {
        container.innerHTML = '<div class="loader"></div>';
        return container.innerHTML;
    }

    if (error) {
        container.innerHTML = `<div class="error-card">${error}</div>`;
        return container.innerHTML;
    }

    if (!output || !output.criteria) {
        const placeholder = getTranslationObject('outputPlaceholders.default');
        container.innerHTML = `
            <div class="placeholder">
                <span class="placeholder-icon">📊</span>
                <h2>Rubric Generator</h2>
                <p>Describe a task or project to generate a professional, structured rubric.</p>
                <p>The AI will create a table with clear criteria and performance level descriptions.</p>
            </div>
        `;
        return container.innerHTML;
    }
    
    const headersHtml = output.performanceLevels.map(level => `<th>${level}</th>`).join('');
    const bodyHtml = output.criteria.map(crit => `
        <tr>
            <td class="rubric-criterion">
                <strong>${crit.name}</strong>
                ${crit.weight ? `<span class="rubric-weight">(${crit.weight} pts)</span>` : ''}
            </td>
            ${crit.descriptors.map(desc => `<td class="rubric-descriptor">${desc}</td>`).join('')}
        </tr>
    `).join('');

    container.innerHTML = `
        <div class="rubric-report">
            <header class="rubric-header">
                <h2>${output.title}</h2>
            </header>
            <div class="rubric-table-container">
                <table class="rubric-table">
                    <thead>
                        <tr>
                            <th>Criteria</th>
                            ${headersHtml}
                        </tr>
                    </thead>
                    <tbody>
                        ${bodyHtml}
                    </tbody>
                </table>
            </div>
        </div>
    `;

    return container.innerHTML;
}

function renderLessonPlannerOutput() {
    const { loading, error, output } = state.teacherSuiteState.lessonPlannerState;
    const container = document.createElement('div');
    
    if (loading) {
        container.innerHTML = '<div class="loader"></div>';
        return container.innerHTML;
    }

    if (error) {
        container.innerHTML = `<div class="error-card">${error}</div>`;
        return container.innerHTML;
    }

    if (!output) {
        const placeholder = getTranslationObject('outputPlaceholders.default');
        container.innerHTML = `
            <div class="placeholder">
                <span class="placeholder-icon">🗓️</span>
                <h2>${placeholder.title}</h2>
                <p>Fill out the form on the left to generate a detailed, structured lesson plan.</p>
                <p>The AI will build a complete plan based on your objectives, including a step-by-step timeline.</p>
            </div>
        `;
        return container.innerHTML;
    }

    const sequenceHtml = output.lessonSequence.map(step => `
        <li class="sequence-step">
            <div class="sequence-meta">
                <div class="sequence-phase">${step.phase}</div>
                <div class="sequence-time">⏱️ ${step.time} min</div>
            </div>
            <div class="sequence-activity">${step.activity}</div>
        </li>
    `).join('');

    container.innerHTML = `
        <div class="lesson-plan-report">
            <header class="lesson-plan-header">
                <h2>${output.title}</h2>
                <div class="lesson-plan-meta">
                    <span><strong>Subject:</strong> ${output.subject}</span>
                    <span><strong>Grade:</strong> ${output.gradeLevel}</span>
                    <span><strong>Time:</strong> ${output.timeAllotment} mins</span>
                </div>
            </header>

            <section class="lesson-plan-section">
                <h3>🎯 Learning Objectives</h3>
                <ul>
                    ${output.learningObjectives.map(obj => `<li>${obj}</li>`).join('')}
                </ul>
            </section>
            
            <section class="lesson-plan-section">
                <h3>🛠️ Materials & Preparation</h3>
                <ul>
                    ${output.materials.map(mat => `<li>${mat}</li>`).join('')}
                </ul>
            </section>

            <section class="lesson-plan-section">
                <h3>🚀 Lesson Sequence</h3>
                <ol class="lesson-sequence">
                    ${sequenceHtml}
                </ol>
            </section>
            
            <div class="lesson-plan-grid">
                <section class="lesson-plan-section">
                    <h3>🎨 Differentiation</h3>
                    <div class="differentiation-grid">
                        <div>
                            <h4>Support</h4>
                            <div>${output.differentiation.support}</div>
                        </div>
                        <div>
                            <h4>Challenge</h4>
                            <div>${output.differentiation.challenge}</div>
                        </div>
                    </div>
                </section>
                <section class="lesson-plan-section">
                    <h3>✅ Assessment</h3>
                    <div class="assessment-grid">
                        <div>
                           <h4>Formative</h4>
                           <p>${output.assessment.formative}</p>
                        </div>
                        <div>
                           <h4>Summative</h4>
                           <p>${output.assessment.summative}</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    `;

    return container.innerHTML;
}

function renderHypothesisGeneratorOutput() {
    const { loading, error, output } = state.teacherSuiteState.hypothesisGeneratorState;
    const container = document.createElement('div');
    
    if (loading) {
        container.innerHTML = '<div class="loader"></div>';
        return container.innerHTML;
    }

    if (error) {
        container.innerHTML = `<div class="error-card">${error}</div>`;
        return container.innerHTML;
    }

    if (!output) {
        const placeholder = getTranslationObject('outputPlaceholders.default');
        container.innerHTML = `
            <div class="placeholder">
                <span class="placeholder-icon">💡</span>
                <h2>Hypothesis Generator</h2>
                <p>Turn an observation into a fully-formed scientific hypothesis.</p>
                <p>The AI will help you define variables, structure your statement, and plan your test.</p>
            </div>
        `;
        return container.innerHTML;
    }

    container.innerHTML = `
        <div class="hypothesis-report">
            <section class="hypothesis-section">
                <h3>📝 Generated Hypothesis</h3>
                <p class="hypothesis-statement">${output.fullStatement}</p>
            </section>

            <section class="hypothesis-section">
                 <h3>🧩 Deconstructed Hypothesis</h3>
                 <div class="deconstructed-hypothesis">
                    <div class="hypothesis-part if">
                        <span class="part-label">If...</span>
                        <p>${output.formattedHypothesis.if}</p>
                    </div>
                    <div class="hypothesis-part then">
                        <span class="part-label">Then...</span>
                        <p>${output.formattedHypothesis.then}</p>
                    </div>
                    <div class="hypothesis-part because">
                        <span class="part-label">Because...</span>
                        <p>${output.formattedHypothesis.because}</p>
                    </div>
                 </div>
            </section>
            
            <section class="hypothesis-section">
                 <h3>🔬 Key Variables</h3>
                 <div class="variables-grid">
                    <div class="variable-card">
                        <h4>🧪 Independent Variable</h4>
                        <p><strong>${output.variables.independent.name}</strong></p>
                        <p class="variable-detail">${output.variables.independent.howToChange}</p>
                    </div>
                    <div class="variable-card">
                        <h4>📏 Dependent Variable</h4>
                        <p><strong>${output.variables.dependent.name}</strong></p>
                        <p class="variable-detail">${output.variables.dependent.howToMeasure}</p>
                    </div>
                    <div class="variable-card controlled">
                        <h4>⚖️ Controlled Variables</h4>
                        <ul>
                            ${output.variables.controlled.map(v => `<li>${v}</li>`).join('')}
                        </ul>
                    </div>
                 </div>
            </section>

            <section class="hypothesis-section">
                <h3>📋 ${output.testingProtocol.title}</h3>
                <ol class="testing-protocol">
                    ${output.testingProtocol.steps.map(s => `<li>${s}</li>`).join('')}
                </ol>
            </section>
            
            <section class="hypothesis-section feedback-section">
                <h3>⭐ Hypothesis Checklist</h3>
                <p class="feedback-strength">✅ ${output.feedback.strength}</p>
                <p class="feedback-pitfall">⚠️ <strong>Common Pitfall:</strong> ${output.feedback.pitfall}</p>
            </section>

        </div>
    `;

    return container.innerHTML;
}


function renderSafetyProtocolOutput() {
    const { loading, error, output } = state.teacherSuiteState.safetyProtocolGeneratorState;
    const container = document.createElement('div');
    
    if (loading) {
        container.innerHTML = '<div class="loader"></div>';
        return container.innerHTML;
    }

    if (error) {
        container.innerHTML = `<div class="error-card">${error}</div>`;
        return container.innerHTML;
    }

    if (!output || !output.title) {
        const placeholder = getTranslationObject('outputPlaceholders.default');
        container.innerHTML = `
            <div class="placeholder">
                <span class="placeholder-icon">🧯</span>
                <h2>${placeholder.title}</h2>
                <p>Describe the specific equipment and hazards in your planned lab activity to generate a detailed safety protocol sheet.</p>
            </div>
        `;
        return container.innerHTML;
    }

    // Main render logic for the structured output
    const equipmentHtml = output.equipmentSafety.map(item => `
        <div class="equipment-card">
            <h4>${item.equipment}</h4>
            <ul>
                ${item.guidelines.map(rule => `<li>${rule}</li>`).join('')}
            </ul>
        </div>
    `).join('');

    const emergencyHtml = output.emergencyProcedures.map(item => `
        <div class="emergency-card">
            <h4><span class="emergency-icon">${item.icon}</span> ${item.scenario}</h4>
            <ol>
                ${item.steps.map(step => `<li>${step}</li>`).join('')}
            </ol>
        </div>
    `).join('');

    container.innerHTML = `
        <div class="safety-protocol-report">
            <header class="safety-header">
                <h2>${output.title}</h2>
            </header>
            
            <section class="safety-section emergency-section">
                <h3><span class="section-icon">🚨</span> Emergency Procedures</h3>
                <div class="emergency-grid">
                    ${emergencyHtml}
                </div>
            </section>

            <section class="safety-section">
                <h3><span class="section-icon">🛡️</span> General Lab Rules</h3>
                <ul>
                    ${output.generalRules.map(rule => `<li>${rule}</li>`).join('')}
                </ul>
            </section>

            <section class="safety-section">
                <h3><span class="section-icon">🔬</span> Equipment & Material Safety</h3>
                <div class="equipment-grid">
                    ${equipmentHtml}
                </div>
            </section>
            
            <div class="safety-grid">
                 <section class="safety-section">
                    <h3><span class="section-icon">🧑‍🏫</span> Teacher Responsibilities</h3>
                    <ul>
                        ${output.teacherResponsibilities.map(rule => `<li>${rule}</li>`).join('')}
                    </ul>
                </section>
                <section class="safety-section">
                    <h3><span class="section-icon">🧑‍🎓</span> Student Responsibilities</h3>
                    <ul>
                        ${output.studentResponsibilities.map(rule => `<li>${rule}</li>`).join('')}
                    </ul>
                </section>
            </div>

            <section class="safety-section">
                <h3><span class="section-icon">🗑️</span> Waste Disposal</h3>
                <p>${output.disposalNotes}</p>
            </section>
        </div>
    `;

    return container.innerHTML;
}

function renderFieldTripPlannerOutput() {
    const { loading, error, output } = state.teacherSuiteState.fieldTripPlannerState;
    const container = document.createElement('div');
    
    if (loading) {
        container.innerHTML = '<div class="loader"></div>';
        return container.innerHTML;
    }

    if (error) {
        container.innerHTML = `<div class="error-card">${error}</div>`;
        return container.innerHTML;
    }

    if (!output || !output.tripTitle) {
        const placeholder = getTranslationObject('outputPlaceholders.default');
        container.innerHTML = `
            <div class="placeholder">
                <span class="placeholder-icon">🚌</span>
                <h2>Field Trip Planner</h2>
                <p>Fill out the form to generate a complete, detailed itinerary for your next educational adventure.</p>
                <p>The AI will create a structured plan including logistics, schedules, checklists, and more.</p>
            </div>
        `;
        return container.innerHTML;
    }

    const checklistsHtml = `
        <div class="checklists-grid">
            <div class="checklist teacher-checklist">
                <h4>🧑‍🏫 Teacher Checklist</h4>
                <ul>
                    ${output.checklists.teacher.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
            <div class="checklist student-checklist">
                <h4>🧑‍🎓 Student Checklist</h4>
                <ul>
                    ${output.checklists.student.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;

    const timelineHtml = output.timeline.map(phase => `
        <div class="timeline-phase">
            <h3><span class="timeline-icon">${phase.icon}</span> ${phase.phase} Activities</h3>
            <ul class="timeline-items">
                ${phase.activities.map(activity => `
                    <li class="timeline-item">
                        <div class="timeline-time">${activity.time}</div>
                        <div class="timeline-content">
                            <h4>${activity.title}</h4>
                            <p>${activity.description}</p>
                        </div>
                    </li>
                `).join('')}
            </ul>
        </div>
    `).join('');

    container.innerHTML = `
        <div class="field-trip-report">
            <header class="trip-header">
                <h1>${output.tripTitle}</h1>
                <p>${output.gradeLevel} Field Trip to ${output.location}</p>
            </header>

            <section class="trip-section">
                <h3>📌 Overview</h3>
                <p>${output.overview}</p>
            </section>
            
            <section class="trip-section trip-logistics">
                <h3>📢 Key Logistics</h3>
                <ul>
                    <li><strong>📞 Contact:</strong> ${output.logistics.contactInfo}</li>
                    <li><strong>🚌 Transportation:</strong> ${output.logistics.transportation}</li>
                    <li><strong>👥 Ratio:</strong> ${output.logistics.studentChaperoneRatio} (Students to Chaperones)</li>
                    <li><strong>🗓️ Suggested Timing:</strong> ${output.logistics.suggestedTiming}</li>
                </ul>
            </section>
            
            <section class="trip-section">
                <h3>🎯 Learning Objectives</h3>
                <ul class="objectives-list">
                    ${output.learningObjectives.map(obj => `<li>${obj}</li>`).join('')}
                </ul>
            </section>
            
            <section class="trip-section trip-timeline-section">
                ${timelineHtml}
            </section>
            
            <section class="trip-section">
                <h3>✅ Checklists</h3>
                ${checklistsHtml}
            </section>
            
            <section class="trip-section chaperone-guide">
                <h3>🤝 Chaperone Guide</h3>
                <p>${output.chaperoneGuide.introduction}</p>
                <h4>Key Responsibilities:</h4>
                <ul>
                    ${output.chaperoneGuide.responsibilities.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </section>
        </div>
    `;

    return container.innerHTML;
}

function renderNewsletterGeneratorOutput() {
    const { loading, error, output } = state.teacherSuiteState.newsletterGeneratorState;
    const container = document.createElement('div');

    if (loading) {
        container.innerHTML = '<div class="loader"></div>';
        return container.innerHTML;
    }

    if (error) {
        container.innerHTML = `<div class="error-card">${error}</div>`;
        return container.innerHTML;
    }

    if (!output) {
        const placeholder = getTranslationObject('outputPlaceholders.default');
        container.innerHTML = `
            <div class="placeholder">
                <span class="placeholder-icon">📰</span>
                <h2>Classroom Newsletter Generator</h2>
                <p>Create a beautiful, engaging newsletter to share with parents and guardians.</p>
                <p>The AI will format your updates into a professional-looking document.</p>
            </div>
        `;
        return container.innerHTML;
    }

    const datesHtml = output.keyDates.dates.map(item => `
        <div class="date-item">
            <div class="date-item-day">${item.date}</div>
            <div class="date-item-event">${item.event}</div>
        </div>
    `).join('');

    container.innerHTML = `
        <div class="newsletter-report">
            <header class="newsletter-header">
                <h1>${output.newsletterTitle}</h1>
                <p>${output.className} | ${output.date}</p>
            </header>

            ${output.teacherNote.content ? `
            <section class="newsletter-section teacher-note">
                <h2>${output.teacherNote.title}</h2>
                ${output.teacherNote.content}
            </section>
            ` : ''}

            <div class="newsletter-grid">
                <section class="newsletter-section">
                    <h2>${output.thisWeekRecap.title}</h2>
                    <div>${output.thisWeekRecap.content}</div>
                </section>
                <section class="newsletter-section">
                    <h2>${output.lookingAhead.title}</h2>
                    <div>${output.lookingAhead.content}</div>
                </section>
            </div>

            ${output.keyDates.dates.length > 0 ? `
            <section class="newsletter-section key-dates-box">
                <h2>${output.keyDates.title}</h2>
                <div class="dates-list">
                    ${datesHtml}
                </div>
            </section>
            ` : ''}
        </div>
    `;
    return container.innerHTML;
}

function renderExperimentalDesignHelperOutput() {
    const { loading, error, output } = state.teacherSuiteState.experimentalDesignHelperState;
    const container = document.createElement('div');
    
    if (loading) {
        container.innerHTML = '<div class="loader"></div>';
        return container.innerHTML;
    }

    if (error) {
        container.innerHTML = `<div class="error-card">${error}</div>`;
        return container.innerHTML;
    }

    if (!output) {
        const placeholder = getTranslationObject('outputPlaceholders.default');
        container.innerHTML = `
            <div class="placeholder">
                <span class="placeholder-icon">🧑‍🔬</span>
                <h2>Experimental Design Helper</h2>
                <p>Pose a research question to generate a complete, structured experimental plan.</p>
                <p>The AI will outline the hypothesis, variables, materials, safety, and a step-by-step procedure.</p>
            </div>
        `;
        return container.innerHTML;
    }

    container.innerHTML = `
        <div class="experimental-design-report">
            <header class="experimental-design-header">
                <h2>${output.title}</h2>
            </header>
            
            <section class="experimental-design-section">
                <h3>💡 Hypothesis</h3>
                <p class="hypothesis-statement">${output.hypothesis}</p>
            </section>
            
            <section class="experimental-design-section">
                <h3>🔬 Variables</h3>
                <div class="variables-grid">
                    <div class="variable-card">
                        <h4>Independent Variable</h4>
                        <p><strong>${output.variables.independent.name}</strong></p>
                        <p class="variable-detail">${output.variables.independent.description}</p>
                    </div>
                    <div class="variable-card">
                        <h4>Dependent Variable</h4>
                        <p><strong>${output.variables.dependent.name}</strong></p>
                        <p class="variable-detail">${output.variables.dependent.description}</p>
                    </div>
                    <div class="variable-card controlled">
                        <h4>Controlled Variables</h4>
                        <ul>
                            ${output.variables.controlled.map(v => `<li>${v}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </section>
            
            <div class="experimental-design-grid">
                <section class="experimental-design-section">
                    <h3>🧪 Materials</h3>
                    <ul>${output.materials.map(m => `<li>${m}</li>`).join('')}</ul>
                </section>
                <section class="experimental-design-section safety">
                    <h3>⚠️ Safety Precautions</h3>
                    <ul>${output.safetyPrecautions.map(s => `<li>${s}</li>`).join('')}</ul>
                </section>
            </div>
            
            <section class="experimental-design-section">
                <h3>📋 Procedure</h3>
                <ol class="step-by-step-procedure">
                    ${output.procedure.map(step => `<li>${step}</li>`).join('')}
                </ol>
            </section>

            <section class="experimental-design-section">
                <h3>📊 Data Collection</h3>
                <p>${output.dataCollection}</p>
            </section>
        </div>
    `;

    return container.innerHTML;
}


function renderErrorAnalysisOutput() {
    const { loading, error, output } = state.teacherSuiteState.experimentalErrorAnalysisState;
    const container = document.createElement('div');
    
    if (loading) {
        container.innerHTML = '<div class="loader"></div>';
        return container.innerHTML;
    }

    if (error) {
        container.innerHTML = `<div class="error-card">${error}</div>`;
        return container.innerHTML;
    }

    if (!output) {
        const placeholder = getTranslationObject('outputPlaceholders.default');
        container.innerHTML = `
            <div class="placeholder">
                <span class="placeholder-icon">📉</span>
                <h2>${placeholder.title}</h2>
                <p>${placeholder.p1}</p>
                <p>Submit a lab report on the left for a detailed, AI-powered analysis.</p>
            </div>
        `;
        return container.innerHTML;
    }

    // We have data, let's render the report
    const scoreColorClass = output.overallScore >= 80 ? 'high' : output.overallScore >= 60 ? 'medium' : 'low';
    
    const breakdownHtml = output.criteriaBreakdown.map(item => `
        <details class="analysis-criterion">
            <summary>
                <span class="criterion-title">${item.criterion}</span>
                <span class="criterion-score">${item.score}</span>
            </summary>
            <div class="criterion-content">
                <blockquote>${item.studentExcerpt}</blockquote>
                <p>${item.feedback}</p>
            </div>
        </details>
    `).join('');

    const positivesHtml = output.positivePoints.map(item => `<li>✅ ${item}</li>`).join('');
    const suggestionsHtml = output.suggestionsForImprovement.map(item => `<li>💡 ${item}</li>`).join('');

    container.innerHTML = `
        <div class="analysis-report">
            <div class="analysis-header">
                <div class="analysis-score-wrapper">
                    <div class="analysis-score ${scoreColorClass}">
                        <span>${output.overallScore}</span>
                    </div>
                    <h3>Overall Score</h3>
                </div>
                <div class="analysis-summary">
                    <h3>Overall Feedback</h3>
                    <p>${output.overallFeedback}</p>
                </div>
            </div>

            <div class="analysis-breakdown">
                <h3>Criteria Breakdown</h3>
                ${breakdownHtml}
            </div>

            <div class="analysis-footer">
                <div class="summary-list positives">
                    <h4>What Went Well</h4>
                    <ul>${positivesHtml}</ul>
                </div>
                <div class="summary-list suggestions">
                    <h4>Suggestions for Improvement</h4>
                    <ul>${suggestionsHtml}</ul>
                </div>
            </div>
        </div>
    `;

    return container.innerHTML;
}

function renderLabReportAssistantOutput() {
    const { loading, error, output } = state.teacherSuiteState.labReportAssistantState;
    const container = document.createElement('div');
    
    if (loading) {
        container.innerHTML = '<div class="loader"></div>';
        return container.innerHTML;
    }

    if (error) {
        container.innerHTML = `<div class="error-card">${error}</div>`;
        return container.innerHTML;
    }

    if (!output) {
        const placeholder = getTranslationObject('outputPlaceholders.default');
        container.innerHTML = `
            <div class="placeholder">
                <span class="placeholder-icon">📝</span>
                <h2>Exemplar Lab Report Generator</h2>
                <p>Provide a topic to generate a complete, A+ grade lab report.</p>
                <p>The AI will create a model report with data, analysis, and even a chart, perfect for showing students what a great report looks like.</p>
            </div>
        `;
        return container.innerHTML;
    }
    
    const tableHtml = `
        <table class="data-table">
            <thead>
                <tr>
                    ${output.results.dataTable.headers.map(h => `<th>${h}</th>`).join('')}
                </tr>
            </thead>
            <tbody>
                ${output.results.dataTable.rows.map(row => `
                    <tr>
                        ${row.map(cell => `<td>${cell}</td>`).join('')}
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;

    const chartValues = output.results.dataTable.rows.map(row => row[1]).filter(val => typeof val === 'number');
    const maxValue = Math.max(...chartValues);
    
    const chartHtml = `
        <div class="chart-container">
            <h4>${output.results.visualization.title}</h4>
            <div class="bar-chart">
                <div class="y-axis-label">${output.results.visualization.y_axis_label}</div>
                <div class="chart-area">
                    ${output.results.dataTable.rows.map(row => `
                        <div class="bar" style="--value: ${row[1]}; --max-value: ${maxValue};">
                            <div class="bar-label-value">${row[1]}</div>
                            <div class="bar-label-category">${row[0]}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="x-axis-label">${output.results.visualization.x_axis_label}</div>
        </div>
    `;


    container.innerHTML = `
        <div class="lab-report-document">
            <header class="lab-report-header">
                <h1>${output.title}</h1>
            </header>

            <section class="lab-report-section">
                <h2>Introduction</h2>
                <p><strong>Background:</strong> ${output.introduction.background}</p>
                <p><strong>Objective:</strong> ${output.introduction.objective}</p>
                <p><strong>Hypothesis:</strong> <span class="hypothesis-statement">${output.introduction.hypothesis}</span></p>
            </section>

            <section class="lab-report-section">
                <h2>Materials</h2>
                <ul>${output.materials.map(m => `<li>${m}</li>`).join('')}</ul>
            </section>

            <section class="lab-report-section">
                <h2>Procedure</h2>
                <ol>${output.procedure.map(p => `<li>${p}</li>`).join('')}</ol>
            </section>

            <section class="lab-report-section">
                <h2>Results</h2>
                <p>${output.results.summary}</p>
                <div class="results-grid">
                    <div class="data-table-container">${tableHtml}</div>
                    ${chartHtml}
                </div>
            </section>

            <section class="lab-report-section">
                <h2>Analysis & Discussion</h2>
                <p>${output.analysis}</p>
            </section>

            <section class="lab-report-section">
                <h2>Conclusion</h2>
                <p>${output.conclusion}</p>
            </section>
        </div>
    `;

    return container.innerHTML;
}


// All student form and output renderers
function renderScienceInTheWildForm(toolKey) { 
    const { uiState } = state.studentSuiteState.scienceInTheWildState;
     return `
        <div class="form-container">
            <form>
                <fieldset>
                    <legend>🏞️ ${t('tabs.scienceInTheWild')}
                         <button type="button" class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                    ${ (uiState === 'result' || uiState === 'chatting') ? `
                        <p>What would you like to do with this discovery?</p>
                        <div class="form-grid-2">
                            <button type="button" data-action="start-over-wild">${t('buttons.startOver')}</button>
                            <button type="button" data-action="add-to-journal" class="secondary">${t('buttons.addToJournal')}</button>
                        </div>
                    ` : `<p>Use the controls in the main panel to start exploring.</p>`}
                </fieldset>
            </form>
        </div>
    `;
}

function renderScienceInTheWildOutput() { 
    const { uiState, stream, imageData, analysisResult, activeHotspot, messages, loading, error } = state.studentSuiteState.scienceInTheWildState;
    const container = document.createElement('div');
    
    if (error) {
        container.innerHTML = `<div class="error-card">${error}</div>`;
        return container.innerHTML;
    }

    let content = '';

    switch (uiState) {
        case 'initial':
            const placeholder = getTranslationObject('outputPlaceholders.scienceInTheWild');
            content = `
                <div class="placeholder">
                    <span class="placeholder-icon">🏞️</span>
                    <h2>${placeholder.title}</h2>
                    <p>${placeholder.p1}</p>
                    <p>${placeholder.p2}</p>
                    <div class="wild-controls">
                        <button type="button" data-action="use-camera">${t('buttons.useCamera')}</button>
                        <label class="button-label" for="upload-image-input">${t('buttons.uploadImage')}</label>
                        <input type="file" id="upload-image-input" accept="image/*" style="display:none;">
                    </div>
                </div>
            `;
            break;

        case 'camera':
            content = `
                <div class="camera-view">
                    <video id="camera-stream" autoplay playsinline></video>
                    <div class="camera-overlay-buttons">
                        <button data-action="capture-image">${t('buttons.capture')}</button>
                        <button data-action="cancel-camera" class="secondary">${t('buttons.cancel')}</button>
                    </div>
                </div>
            `;
            break;

        case 'analyzing':
            content = `
                <div class="image-analysis-container">
                    <img src="${imageData}" alt="Analysis subject" class="analysis-image">
                    <div class="loader-overlay">
                        <div class="loader"></div>
                        <p>Analyzing your world...</p>
                    </div>
                </div>
            `;
            break;
        
        case 'result':
        case 'chatting':
            const hotspotsHtml = analysisResult.hotspots.map((h, i) => `
                <div class="hotspot" data-action="hotspot-click" data-hotspot-index="${i}" style="left: ${h.x}%; top: ${h.y}%;" title="${h.title}">
                    ${i + 1}
                </div>
            `).join('');
            
            const chatMessagesHtml = messages.map(msg => {
                if(msg.role === 'user') {
                    return `<div class="chat-message user"><p>${msg.content}</p></div>`;
                } else {
                    return `<div class="chat-message ai">${msg.isHtml ? msg.content : `<p>${msg.content}</p>`}</div>`;
                }
            }).join('');

            content = `
                <div class="wild-interactive-grid">
                    <div class="wild-image-pane">
                        <div class="image-analysis-container">
                            <img src="${imageData}" alt="Analysis subject" class="analysis-image">
                            <div class="hotspots-overlay">${hotspotsHtml}</div>
                        </div>
                        <p class="wild-summary">${analysisResult.overall_summary}</p>
                    </div>
                    <div class="wild-chat-pane">
                        ${uiState === 'chatting' ? `
                            <div class="chat-messages" id="wild-chat-messages">${chatMessagesHtml}${loading ? '<div class="loader-dots"><div class="dot"></div><div class="dot"></div><div class="dot"></div></div>' : ''}</div>
                            <form class="chat-input-form" id="wild-chat-form">
                                <input type="text" name="wildChat" placeholder="${t('placeholders.wildChat')}" required autocomplete="off">
                                <button type="submit">${t('buttons.send')}</button>
                            </form>
                        ` : `
                            <div class="placeholder">
                                <span class="placeholder-icon">👆</span>
                                <h2>Discoveries Found!</h2>
                                <p>Click on a pulsing hotspot on the image to learn more about a specific scientific concept.</p>
                            </div>
                        `}
                    </div>
                </div>
            `;
            break;

        default:
            content = `<div class="error-card">Unknown UI state: ${uiState}</div>`;
    }
    container.innerHTML = `<div class="output-content full-width-output">${content}</div>`;
    return container.innerHTML;
}
function renderFieldJournalOutput() { 
    const { entries } = state.studentSuiteState.fieldJournalState;

    if (entries.length === 0) {
        const placeholder = getTranslationObject('outputPlaceholders.fieldJournal');
        return `
            <div class="placeholder">
                <span class="placeholder-icon">📖</span>
                <h2>${placeholder.title}</h2>
                <p>${placeholder.p1}</p>
                <p>${placeholder.p2}</p>
            </div>
        `;
    }

    return `
        <div class="output-content">
            <div class="journal-grid">
                ${entries.map(entry => `
                    <div class="journal-card" data-action="open-journal-entry" data-entry-id="${entry.id}">
                        <img src="${entry.image}" alt="${entry.title}" class="journal-card-img">
                        <div class="journal-card-overlay">
                            <h3 class="journal-card-title">${entry.title}</h3>
                            <p class="journal-card-date">${new Date(entry.date).toLocaleString()}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function renderJournalModal() {
    const { isModalOpen, selectedEntry } = state.studentSuiteState.fieldJournalState;
    if (!isModalOpen || !selectedEntry) return '';
    
    const chatHtml = selectedEntry.chatHistory.map(msg => {
        if(msg.role === 'user') {
            return `<div class="chat-message user"><p>${msg.content}</p></div>`;
        } else {
            return `<div class="chat-message ai">${msg.isHtml ? msg.content : `<p>${msg.content}</p>`}</div>`;
        }
    }).join('');

    return `
        <div class="modal-overlay" data-action="close-journal-modal">
            <div class="modal-content journal-modal-content">
                <button class="modal-close" data-action="close-journal-modal">&times;</button>
                <div class="modal-header">
                    <h2>${selectedEntry.title}</h2>
                    <p>${new Date(selectedEntry.date).toLocaleString()}</p>
                </div>
                <div class="modal-body">
                    <img src="${selectedEntry.image}" alt="${selectedEntry.title}" class="journal-modal-image"/>
                    <h3>Chat History</h3>
                    <div class="chat-messages">${chatHtml}</div>
                </div>
            </div>
        </div>
    `;
}

function renderExamPrepForm(toolKey) { 
    const examState = state.studentSuiteState.examPrepCenterState;
    const examOptions = Object.entries(examState.exams).map(([id, exam]) => 
        `<option value="${id}" ${examState.selectedExam === id ? 'selected' : ''}>${(exam as any).name}</option>`
    ).join('');

    return `
        <div class="form-container">
            <form id="exam-prep-center-form">
                <fieldset>
                    <legend>🎓 ${t('tabs.examPrepCenter')}
                        <button class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                     <div>
                        <label for="examSelect">${t('labels.examSelect')}</label>
                        <select id="examSelect" name="examId" ${examState.uiState === 'test' ? 'disabled' : ''}>
                            <option value="">-- Select an Exam --</option>
                            ${examOptions}
                        </select>
                    </div>
                    ${examState.uiState !== 'test' ? `
                    <div class="test-options">
                        <button type="button" data-action="start-full-test" ${!examState.selectedExam ? 'disabled' : ''}>${t('buttons.startFull')}</button>
                        <button type="button" data-action="start-targeted-test" class="secondary" ${!examState.selectedExam || examState.weaknesses.length === 0 ? 'disabled' : ''}>
                            ${t('buttons.startTargeted')} (${examState.weaknesses.length} topics)
                        </button>
                    </div>
                    ` : `
                     <button type="button" data-action="cancel-test" class="secondary">${t('buttons.cancel')}</button>
                    `}
                </fieldset>
            </form>
        </div>
    `;
}
function renderExamPrepOutput() { 
    const { loading, error, uiState, selectedExam, exams, history, strengths, weaknesses, activeTest, currentQuestionIndex, userAnswers, testScore } = state.studentSuiteState.examPrepCenterState;
    const container = document.createElement('div');
    const data = state.studentSuiteState.examPrepCenterState;

    if (error) {
        container.innerHTML = `<div class="error-card">${error}</div>`;
        return container.innerHTML;
    }
    if (loading) {
        container.innerHTML = '<div class="loader"></div>';
        return container.innerHTML;
    }

    if (!selectedExam) {
        renderMultiCardOutput(container, data, 'outputPlaceholders.examPrepCenter');
        return container.innerHTML;
    }
    
    let content = '';
    const examHistory = history[selectedExam] || [];
    const latestScore = examHistory.length > 0 ? examHistory[examHistory.length - 1].score : 0;

    switch (uiState) {
        case 'initial':
            content = `
                <div class="prep-dashboard">
                    <div class="prep-widget progress-widget">
                        <h3>Overall Progress</h3>
                        <div class="progress-circle" style="--progress: ${latestScore}">
                            <div class="progress-value">${latestScore}%</div>
                        </div>
                    </div>
                    <div class="prep-widget">
                        <h3>💪 Strengths</h3>
                        ${strengths.length > 0 ? `<ul class="topic-list">${strengths.map(s => `<li class="topic-tag strength-tag">${s}</li>`).join('')}</ul>` : '<p>Take a test to identify your strengths!</p>'}
                    </div>
                    <div class="prep-widget">
                        <h3>🧠 Weaknesses</h3>
                        ${weaknesses.length > 0 ? `<ul class="topic-list">${weaknesses.map(w => `<li class="topic-tag weakness-tag">${w}</li>`).join('')}</ul>` : '<p>No weaknesses identified yet. Great job!</p>'}
                    </div>
                    <div class="prep-widget history-widget">
                         <h3>Test History: ${exams[selectedExam]?.name}</h3>
                         ${examHistory.length > 0 ? `
                         <table class="history-table">
                            <thead><tr><th>Date</th><th>Score</th></tr></thead>
                            <tbody>
                                ${[...examHistory].reverse().map(h => `<tr><td>${h.date}</td><td>${h.score}%</td></tr>`).join('')}
                            </tbody>
                         </table>` : '<p>No test history for this exam yet.</p>'}
                    </div>
                </div>
            `;
            break;
        
        case 'test':
            const currentQuestion = activeTest[currentQuestionIndex];
            content = `
                <div class="test-container">
                    <div class="test-progress-bar" style="width: ${((currentQuestionIndex + 1) / activeTest.length) * 100}%"></div>
                    <div class="test-question-header">
                        Question ${currentQuestionIndex + 1} of ${activeTest.length}
                    </div>
                    <div class="content-card blue">
                        <h3>${currentQuestion.topic}</h3>
                        <p class="question-text">${currentQuestion.question}</p>
                    </div>
                    <div class="test-options">
                        ${currentQuestion.options.map(option => `
                            <button class="test-answer-btn" data-action="answer-test-question" data-answer="${option}">${option}</button>
                        `).join('')}
                    </div>
                </div>
            `;
            break;

        case 'results':
             content = `
                <div class="test-results-container">
                    <div class="prep-widget progress-widget">
                        <h3>Your Score</h3>
                        <div class="progress-circle" style="--progress: ${testScore}">
                            <div class="progress-value">${testScore}%</div>
                        </div>
                    </div>
                    <div class="prep-widget">
                        <h3>Review Your Answers</h3>
                        <ul class="results-list">
                        ${activeTest.map((q, i) => `
                            <li class="result-item ${userAnswers[i] === q.answer ? 'correct' : 'incorrect'}">
                                <p class="question-text">${i + 1}. ${q.question}</p>
                                <p>Your answer: ${userAnswers[i]}</p>
                                ${userAnswers[i] !== q.answer ? `<p>Correct answer: ${q.answer}</p>` : ''}
                            </li>
                        `).join('')}
                        </ul>
                    </div>
                     <div class="tool-actions">
                        <button data-action="back-to-exam-dashboard">${t('buttons.backToDashboard')}</button>
                    </div>
                </div>
            `;
            break;
    }
    container.innerHTML = `<div class="output-content">${content}</div>`;
    return container.innerHTML;
}

function renderFlashcardGeneratorForm(toolKey) {
    return `
        <div class="form-container">
            <form id="flashcard-generator-form">
                <fieldset>
                    <legend>🗂️ ${t('tabs.flashcardGenerator')}
                        <button class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                    <div>
                        <label for="fcTopic">${t('labels.flashcardTopic')}</label>
                        <input type="text" id="fcTopic" name="topic" placeholder="${t('placeholders.flashcardTopic')}" required>
                    </div>
                    <div class="form-grid-2">
                        <div>
                            <label for="fcNumCards">${t('labels.numFlashcards')}</label>
                            <input type="number" id="fcNumCards" name="numCards" value="12" min="4" max="20" placeholder="${t('placeholders.numFlashcards')}" required>
                        </div>
                        <div>
                            <label for="fcGradeLevel">${t('labels.gradeLevel')}</label>
                            <select id="fcGradeLevel" name="gradeLevel">
                                <option value="Elementary School">Elementary</option>
                                <option value="Middle School" selected>Middle School</option>
                                <option value="High School">High School</option>
                                <option value="College">College</option>
                            </select>
                        </div>
                    </div>
                    <button type="submit">${t('buttons.generateFlashcards')}</button>
                </fieldset>
            </form>
        </div>
    `;
}

function renderFlashcardGeneratorOutput() {
    const { loading, error, output } = state.studentSuiteState.flashcardGeneratorState;
    const container = document.createElement('div');
    
    if (loading) {
        container.innerHTML = '<div class="loader"></div>';
        return container.innerHTML;
    }

    if (error) {
        container.innerHTML = `<div class="error-card">${error}</div>`;
        return container.innerHTML;
    }

    if (!output) {
        const placeholder = getTranslationObject('outputPlaceholders.flashcardGenerator');
        container.innerHTML = `
            <div class="placeholder">
                <span class="placeholder-icon">🗂️</span>
                <h2>${placeholder.title}</h2>
                <p>${placeholder.p1}</p>
                <p>${placeholder.p2}</p>
            </div>
        `;
        return container.innerHTML;
    }

    const cardsHtml = output.cards.map((card, index) => {
        const colors = ['blue', 'teal', 'green', 'orange', 'purple', 'pink'];
        const color = colors[index % colors.length];
        return `
            <div class="flashcard ${color}" data-action="flip-card">
                <div class="flashcard-inner">
                    <div class="flashcard-front">
                        <h3>${card.term}</h3>
                    </div>
                    <div class="flashcard-back">
                        <p>${card.definition}</p>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    container.innerHTML = `
        <div class="output-content">
            <h2 class="deck-title">${output.deckTitle}</h2>
            <div class="flashcard-grid">
                ${cardsHtml}
            </div>
        </div>
    `;

    return container.innerHTML;
}

function renderConceptExplainerForm(toolKey) { 
    return `
        <div class="form-container">
            <form id="concept-explainer-form">
                <fieldset>
                    <legend>🧠 ${t('tabs.conceptExplainer')}
                        <button class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                     <div>
                        <label for="ceTopic">${t('labels.conceptTopic')}</label>
                        <input type="text" id="ceTopic" name="topic" placeholder="${t('placeholders.conceptTopic')}" required>
                    </div>
                    <div>
                        <label for="ceGradeLevel">${t('labels.gradeLevel')}</label>
                        <select id="ceGradeLevel" name="gradeLevel">
                            <option value="Elementary School">Elementary</option>
                            <option value="Middle School" selected>Middle School</option>
                            <option value="High School">High School</option>
                            <option value="College">College</option>
                        </select>
                    </div>
                    <button type="submit">${t('buttons.explainConcept')}</button>
                </fieldset>
            </form>
        </div>
    `;
}
function renderConceptExplainerOutput() { 
    const { loading, error, mainExplanation, analogy, quiz, loadingAnalogy, loadingQuiz } = state.studentSuiteState.conceptExplainerState;
    const container = document.createElement('div');
    const data = state.studentSuiteState.conceptExplainerState;
    
    if (!mainExplanation && !loading && !error) {
        renderMultiCardOutput(container, data, 'outputPlaceholders.conceptExplainer');
        return container.innerHTML;
    }

    if (loading) {
        container.innerHTML = '<div class="loader"></div>';
        return container.innerHTML;
    }
    if (error) {
        container.innerHTML = `<div class="error-card">${error}</div>`;
        return container.innerHTML;
    }

    let quizHtml = '';
    if (quiz) {
        quizHtml = quiz.map(q => `
            <div class="content-card purple">
                <p class="question-text">${q.question}</p>
                <ul class="question-options">
                    ${q.options.map(o => `<li>${o}</li>`).join('')}
                </ul>
                <details><summary>Show Answer</summary><p>${q.answer}</p></details>
            </div>
        `).join('');
    }

    container.innerHTML = `
        <div class="output-content">
            ${mainExplanation ? `
                <div class="content-card blue">
                    ${mainExplanation}
                </div>
                <div class="tool-actions">
                    <button data-action="request-analogy" ${loadingAnalogy ? 'disabled' : ''}>
                        ${loadingAnalogy ? '<div class="loader-dots small-loader"></div>' : t('buttons.requestAnalogy')}
                    </button>
                    <button data-action="request-quiz" class="secondary" ${loadingQuiz ? 'disabled' : ''}>
                        ${loadingQuiz ? '<div class="loader-dots small-loader"></div>' : t('buttons.requestQuiz')}
                    </button>
                </div>
            ` : ''}
            
            ${analogy ? `<div class="content-card green"><h3>Analogy</h3><p>${analogy}</p></div>` : ''}
            ${quizHtml}
        </div>
    `;

    return container.innerHTML;
}
function renderFormulaSolverForm(toolKey) { 
     return `
        <div class="form-container">
            <form id="formula-solver-form">
                <fieldset>
                    <legend>➗ ${t('tabs.formulaSolver')}
                        <button class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                     <div>
                        <label for="fsProblem">${t('labels.solverProblem')}</label>
                        <textarea id="fsProblem" name="solverProblem" class="sci-input" placeholder="${t('placeholders.solverProblem')}" required></textarea>
                    </div>
                    <button type="submit">${t('buttons.showSolution')}</button>
                </fieldset>
            </form>
        </div>
    `;
}
function renderFormulaSolverOutput() { 
    const { loading, error, uiState, deconstruction, fullSolution, guidedSteps, currentStep, practiceProblem, loadingPractice } = state.studentSuiteState.formulaSolverState;
    const container = document.createElement('div');
    const data = state.studentSuiteState.formulaSolverState;

     if (uiState === 'initial' && !loading && !error) {
        renderMultiCardOutput(container, data, 'outputPlaceholders.formulaSolver');
        return container.innerHTML;
    }
    if (loading) {
        container.innerHTML = '<div class="loader"></div>';
        return container.innerHTML;
    }
    if (error) {
        container.innerHTML = `<div class="error-card">${error}</div>`;
        return container.innerHTML;
    }

    let content = '';
    
    if (deconstruction) {
        content += `
            <div class="content-card blue">
                <h3>Problem Deconstruction</h3>
                <p><strong>Givens:</strong> ${deconstruction.givens.join(', ')}</p>
                <p><strong>Find:</strong> ${deconstruction.find}</p>
                <p><strong>Formula:</strong> ${deconstruction.formula}</p>
            </div>
        `;
    }

    switch (uiState) {
        case 'result':
            content += `
                <div class="tool-actions">
                    <button data-action="show-full-solution">${t('buttons.showFullSolution')}</button>
                    <button data-action="start-guided-solution" class="secondary">${t('buttons.guideMe')}</button>
                </div>
            `;
            break;
        case 'solution':
            content += `
                <div class="content-card green">
                    <h3>Full Solution</h3>
                    <div>${fullSolution}</div>
                </div>
                <div class="tool-actions">
                    <button data-action="request-practice-problem" ${loadingPractice ? 'disabled' : ''}>
                        ${loadingPractice ? '<div class="loader-dots small-loader"></div>' : t('buttons.practiceAnother')}
                    </button>
                </div>
            `;
            break;
        case 'guided':
            const stepsToShow = guidedSteps.slice(0, currentStep + 1);
            content += `
                <div class="guided-steps-container">
                    <h3>Step-by-Step Solution</h3>
                    ${stepsToShow.map((step, i) => `<div class="content-card green guided-step"><p><strong>Step ${i+1}:</strong> ${step}</p></div>`).join('')}
                </div>
            `;
            if (currentStep < guidedSteps.length - 1) {
                content += `<div class="tool-actions"><button data-action="next-guided-step">${t('buttons.nextStep')}</button></div>`;
            } else {
                 content += `<div class="tool-actions">
                    <button data-action="request-practice-problem" ${loadingPractice ? 'disabled' : ''}>
                        ${loadingPractice ? '<div class="loader-dots small-loader"></div>' : t('buttons.practiceAnother')}
                    </button>
                </div>`;
            }
            break;
        case 'practice':
             content += `
                <div class="content-card orange">
                    <h3>Practice Problem</h3>
                    <p>${practiceProblem}</p>
                </div>
                 <div class="tool-actions">
                     <button data-action="start-over-solver">${t('buttons.startOver')}</button>
                 </div>
            `;
            break;
    }

    container.innerHTML = `<div class="output-content">${content}</div>`;
    return container.innerHTML;
}
function renderPracticeProblemsForm(toolKey) { 
     return `
        <div class="form-container">
            <form id="practice-problems-form">
                <fieldset>
                    <legend>🏋️ ${t('tabs.practiceProblems')}
                        <button class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                     <div>
                        <label for="ppTopic">${t('labels.practiceTopic')}</label>
                        <input type="text" id="ppTopic" name="topic" placeholder="${t('placeholders.practiceTopic')}" required>
                    </div>
                    <div>
                        <label for="ppDifficulty">${t('labels.practiceDifficulty')}</label>
                        <select id="ppDifficulty" name="difficulty">
                            <option value="Easy">Easy</option>
                            <option value="Medium" selected>Medium</option>
                            <option value="Hard">Hard</option>
                        </select>
                    </div>
                    <button type="submit">${t('buttons.startPractice')}</button>
                </fieldset>
            </form>
        </div>
    `;
}
function renderPracticeProblemsOutput() { 
    const { uiState, loading, error, messages } = state.studentSuiteState.practiceProblemsState;
    const container = document.createElement('div');
    const data = state.studentSuiteState.practiceProblemsState;

     if (uiState === 'initial' && !loading && !error) {
        renderMultiCardOutput(container, data, 'outputPlaceholders.practiceProblems');
        return container.innerHTML;
    }
    if (error) {
        container.innerHTML = `<div class="error-card">${error}</div>`;
        return container.innerHTML;
    }
    
    const messagesHtml = messages.map(msg => {
        if(msg.role === 'user') {
            return `<div class="chat-message user"><p>${msg.content}</p></div>`;
        } else {
            const cardColor = msg.isProblem ? 'blue' : 'green';
            return `<div class="chat-message ai"><div class="content-card ${cardColor}">${msg.content}</div></div>`;
        }
    }).join('');

    container.innerHTML = `
        <div class="output-content">
            <div class="practice-arena-container">
                <div class="chat-messages">${messagesHtml}${loading ? '<div class="loader-dots"></div>' : ''}</div>
                <form class="chat-input-form" id="practice-answer-form">
                    <input type="text" name="practiceAnswer" placeholder="${t('placeholders.practiceAnswer')}" required autocomplete="off" ${loading ? 'disabled' : ''}>
                    <button type="submit" ${loading ? 'disabled' : ''}>${t('buttons.send')}</button>
                </form>
            </div>
        </div>
    `;
    return container.innerHTML;
}

function renderInteractiveTutorForm(toolKey) { 
    return `
        <div class="form-container">
            <form>
                <fieldset>
                    <legend>🧑‍🏫 ${t('tabs.interactiveTutor')}
                        <button class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                    <p>${t('toolInfo.interactiveTutor')}</p>
                </fieldset>
            </form>
        </div>
    `;
}

function renderInteractiveTutorOutput() { 
    const { loading, error, messages } = state.studentSuiteState.interactiveTutorState;
    const container = document.createElement('div');
    
    if (error) {
        container.innerHTML = `<div class="error-card">${error}</div>`;
        return container.innerHTML;
    }

    if (messages.length === 0 && !loading) {
        const placeholder = getTranslationObject('outputPlaceholders.interactiveTutor');
        container.innerHTML = `
            <div class="placeholder">
                <span class="placeholder-icon">🧑‍🏫</span>
                <h2>${placeholder.title}</h2>
                <p>${placeholder.p1}</p>
                <p>${placeholder.p2}</p>
            </div>
        `;
    }

    const messagesHtml = messages.map(msg => {
        if(msg.role === 'user') {
            return `<div class="chat-message user"><p>${msg.content}</p></div>`;
        } else {
            return `<div class="chat-message ai"><p>${msg.content}</p></div>`;
        }
    }).join('');

    container.innerHTML = `
        <div class="output-content full-width-output">
            <div class="interactive-tutor-container">
                <div class="chat-messages" id="tutor-chat-messages">${messagesHtml}${loading ? '<div class="loader-dots"></div>' : ''}</div>
                <form class="chat-input-form" id="interactive-tutor-form">
                    <input type="text" name="tutorChat" placeholder="${t('placeholders.tutorChat')}" required autocomplete="off" ${loading ? 'disabled' : ''}>
                    <button type="submit" ${loading ? 'disabled' : ''}>${t('buttons.send')}</button>
                </form>
            </div>
        </div>
    `;
    return container.innerHTML;
}


function renderThreeDViewerForm(toolKey) { 
    return `
        <div class="form-container">
            <form id="three-d-viewer-form">
                <fieldset>
                    <legend>⚛️ ${t('tabs.threeDViewer')}
                        <button class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                    <label for="viewerPrompt">${t('labels.viewerPrompt')}</label>
                    <input type="text" id="viewerPrompt" name="viewerPrompt" placeholder="${t('placeholders.viewerPrompt')}" required>
                    <button type="submit">${t('buttons.visualize')}</button>
                </fieldset>
            </form>
        </div>
    `;
}
function renderThreeDViewerOutput() { 
    const { loading, error, sceneHtml, infoHtml, uiState, quizHtml, scenes, currentModelType } = state.studentSuiteState.threeDViewerState;
    const container = document.createElement('div');
    
    if (loading && !sceneHtml) {
        container.innerHTML = '<div class="loader"></div>';
        return container.innerHTML;
    }

    if (!sceneHtml && !error) {
        const placeholder = getTranslationObject('outputPlaceholders.threeDViewer');
        container.innerHTML = `
            <div class="placeholder">
                <span class="placeholder-icon">⚛️</span>
                <h2>${placeholder.title}</h2>
                <p>${placeholder.p1}</p>
                <p>${placeholder.p2}</p>
            </div>
        `;
        return container.innerHTML;
    }

    if (error && !sceneHtml) {
        container.innerHTML = `<div class="error-card">${error}</div>`;
        return container.innerHTML;
    }

    const modelTypeButtons = [
        { type: 'ball_and_stick', label: 'Ball & Stick' },
        { type: 'space_filling', label: 'Space Filling' },
        { type: 'interaction', label: 'Interaction' }
    ];
    
    const content = `
        <div class="viewer-grid">
            <div class="viewer-scene-pane">
                 <div class="model-representation-controls">
                    ${modelTypeButtons.map(btn => `<button class="model-type-btn ${currentModelType === btn.type ? 'active' : ''}" data-action="change-model-representation" data-model-type="${btn.type}">${btn.label}</button>`).join('')}
                </div>
                <div class="scene-container">
                    ${loading ? '<div class="loader-overlay"><div class="loader"></div></div>' : sceneHtml}
                </div>
                <div class="scene-controls">
                    <button class="small secondary" data-action="toggle-3d-annotations">${t('buttons.hideLabels')}</button>
                    <button class="small secondary" data-action="reset-3d-view">${t('buttons.resetView')}</button>
                </div>
            </div>
            <div class="viewer-info-pane">
                 ${uiState === 'info' ? `
                    <div class="info-pane-header">
                        <h3>Information</h3>
                        <div class="tool-actions">
                             <button data-action="start-3d-quiz">${t('buttons.testUnderstanding')}</button>
                        </div>
                    </div>
                    <div class="info-pane-content">${infoHtml || ''}</div>
                    <div class="chat-container">
                        <div class="chat-messages"></div>
                        <form class="chat-input-form" id="viewer-chat-form">
                            <input type="text" name="viewerChat" placeholder="${t('placeholders.viewerChat')}" required>
                            <button type="submit">${t('buttons.send')}</button>
                        </form>
                    </div>` 
                 : ''}
                 ${uiState === 'quizzing' ? `
                     <div class="info-pane-header">
                        <h3>Quiz Time!</h3>
                        <div class="tool-actions">
                             <button data-action="back-to-3d-info">${t('buttons.backTo3D')}</button>
                        </div>
                    </div>
                    <div class="quiz-container">${quizHtml}</div>` 
                 : ''}
            </div>
        </div>
    `;

    container.innerHTML = `<div class="output-content full-width-output">${content}</div>`;
    return container.innerHTML;
}
function renderDynamicModuleForm(toolKey) { 
    return `
        <div class="form-container">
            <form id="dynamic-module-form">
                <fieldset>
                    <legend>✨ ${t('tabs.dynamicLearningModule')}
                        <button class="help-btn" data-action="open-help-modal" data-tool-key="${toolKey}" title="${t('buttons.help')}">?</button>
                    </legend>
                     <div>
                        <label for="dmTopic">${t('labels.dynamicModuleTopic')}</label>
                        <input type="text" id="dmTopic" name="dynamicModuleTopic" placeholder="${t('placeholders.dynamicModuleTopic')}" required>
                    </div>
                    <button type="submit">${t('buttons.buildModule')}</button>
                </fieldset>
            </form>
        </div>
    `;
}

function renderScientificToolbar() { return '<div id="scientific-toolbar-container"></div>'; }

function renderHelpModal() {
    const { isOpen, toolKey, messages, loading, error } = state.helpModalState;
    if (!isOpen) return '';

    const chatMessagesHtml = messages.map(msg => {
        if(msg.role === 'user') {
            return `<div class="chat-message user"><p>${msg.content}</p></div>`;
        } else {
            return `<div class="chat-message ai"><div class="help-modal-initial-info">${msg.content}</div></div>`;
        }
    }).join('');

    return `
        <div class="modal-overlay" data-action="close-help-modal">
            <div class="modal-content help-modal-content">
                <button class="modal-close" type="button" data-action="close-help-modal">&times;</button>
                <div class="modal-header">
                    <h2>${t('buttons.help')}: ${t(`tabs.${toolKey}`)}</h2>
                </div>
                <div class="modal-body">
                    <div class="chat-messages" id="help-chat-messages">${chatMessagesHtml}${loading ? '<div class="loader-dots"><div class="dot"></div><div class="dot"></div><div class="dot"></div></div>' : ''}</div>
                    <form class="chat-input-form" id="help-chat-form">
                        <input type="text" name="helpChat" placeholder="${t('placeholders.helpChat')}" required autocomplete="off" ${loading ? 'disabled' : ''}>
                        <button type="submit" ${loading ? 'disabled' : ''}>${t('buttons.send')}</button>
                    </form>
                </div>
            </div>
        </div>
    `;
}


// --- EVENT LISTENERS ---

function setupEventListeners() {
    document.body.addEventListener('click', handleDelegatedClick);
    document.body.addEventListener('change', handleDelegatedChange);
    document.body.addEventListener('submit', handleDelegatedSubmit);
}
function handleDelegatedClick(event) {
    const target = event.target as HTMLElement;
    const actionButton = target.closest('[data-action]');
    if (actionButton) {
        event.preventDefault(); 
        const action = actionButton.getAttribute('data-action');
        const toolKey = actionButton.getAttribute('data-tool-key');
        
        // Suite & Tab Switching
        if (action === 'switch-suite') {
            const suite = actionButton.getAttribute('data-suite');
            setState({ activeSuite: suite });
        }
        if (action === 'switch-tab') {
            const suite = actionButton.getAttribute('data-suite');
            const tab = actionButton.getAttribute('data-tab');
            setState({ activeTabs: { ...state.activeTabs, [suite]: tab } });
        }

        // Help Modal
        if (action === 'open-help-modal') handleOpenHelpModal(toolKey);
        if (action === 'close-help-modal') handleCloseHelpModal();

        // Classroom Hub
        if (action === 'select-student') handleSelectStudent(actionButton.getAttribute('data-student-id'));
        if (action === 'back-to-roster') handleBackToRoster();
        if (action === 'open-assign-modal') handleOpenAssignModal(actionButton.getAttribute('data-tool'));
        if (action === 'close-assign-modal') handleCloseAssignModal();
        
        // Generic Actions
        if (action === 'view-in-3d') generate3DModel(actionButton.getAttribute('data-prompt'));
        if (action === 'share-app') handleShareApp();

        // Textbook Generator
        if (action === 'check-matching-game') {
            const blockElement = actionButton.closest('.matching-game');
            if (blockElement) {
                const rows = blockElement.querySelectorAll('.matching-row');
                rows.forEach(rowEl => {
                    const row = rowEl as HTMLElement;
                    const select = row.querySelector('select') as HTMLSelectElement;
                    const correctDefinition = row.dataset.correctDefinition;
                    const selectedDefinition = select.value;

                    row.classList.remove('correct', 'incorrect');
                    if (selectedDefinition === correctDefinition) {
                        row.classList.add('correct');
                    } else if (selectedDefinition !== "") {
                        row.classList.add('incorrect');
                    }
                    select.disabled = true;
                });
                (actionButton as HTMLButtonElement).disabled = true;
            }
        }
        
        // Science in the Wild
        if (action === 'use-camera') handleUseCamera();
        if (action === 'cancel-camera') handleCancelCamera();
        if (action === 'capture-image') handleCaptureImage();
        if (action === 'start-over-wild') handleStartOverWild();
        if (action === 'add-to-journal') handleAddToJournal();
        if (action === 'hotspot-click') {
            const index = parseInt(actionButton.getAttribute('data-hotspot-index'), 10);
            handleHotspotClick(state.studentSuiteState.scienceInTheWildState.analysisResult.hotspots[index]);
        }
        
        // Field Journal
        if (action === 'open-journal-entry') {
            const entryId = actionButton.getAttribute('data-entry-id');
            const entry = state.studentSuiteState.fieldJournalState.entries.find(e => e.id === entryId);
            setState({ studentSuiteState: { ...state.studentSuiteState, fieldJournalState: { ...state.studentSuiteState.fieldJournalState, isModalOpen: true, selectedEntry: entry } } });
        }
        if (action === 'close-journal-modal') {
             setState({ studentSuiteState: { ...state.studentSuiteState, fieldJournalState: { ...state.studentSuiteState.fieldJournalState, isModalOpen: false, selectedEntry: null } } });
        }
        
        // Flashcards
        if (action === 'flip-card') {
            actionButton.classList.toggle('flipped');
        }

        // Concept Explainer
        if (action === 'request-analogy') handleRequestAnalogy();
        if (action === 'request-quiz') handleRequestQuiz();
        
        // Formula Solver
        if (action === 'show-full-solution') handleShowFullSolutionView();
        if (action === 'start-guided-solution') handleStartGuidedSolution();
        if (action === 'next-guided-step') handleNextGuidedStep();
        if (action === 'request-practice-problem') handleRequestPracticeProblem();
        if (action === 'start-over-solver') {
            setState({ studentSuiteState: { ...state.studentSuiteState, formulaSolverState: { ...state.studentSuiteState.formulaSolverState, uiState: 'initial', problem: null, deconstruction: null, fullSolution: null, guidedSteps: [], currentStep: 0, practiceProblem: null } } });
        }

        // Exam Prep Center
        if (action === 'start-full-test') handleStartPracticeTest(false);
        if (action === 'start-targeted-test') handleStartPracticeTest(true);
        if (action === 'answer-test-question') handlePracticeTestAnswer(actionButton.getAttribute('data-answer'));
        if (action === 'back-to-exam-dashboard') {
            setState({ studentSuiteState: { ...state.studentSuiteState, examPrepCenterState: { ...state.studentSuiteState.examPrepCenterState, uiState: 'initial', activeTest: [], currentQuestionIndex: 0, userAnswers: [], testScore: 0 } } });
        }
        if (action === 'cancel-test') {
             setState({ studentSuiteState: { ...state.studentSuiteState, examPrepCenterState: { ...state.studentSuiteState.examPrepCenterState, uiState: 'initial', activeTest: [], currentQuestionIndex: 0, userAnswers: [] } } });
        }

        // 3D Viewer
        if (action === 'change-model-representation') handleChangeModelRepresentation(actionButton.getAttribute('data-model-type'));
        if (action === 'start-3d-quiz') handleStart3DQuiz();
        if (action === 'back-to-3d-info') {
             setState({ studentSuiteState: { ...state.studentSuiteState, threeDViewerState: { ...state.studentSuiteState.threeDViewerState, uiState: 'info' } } });
        }
    }
}

function handleDelegatedChange(event: Event) {
    const target = event.target as HTMLElement;

    if (target.matches('#examSelect')) {
        handleExamSelectChange(event);
    } else if (target.matches('#upload-image-input')) {
        handleUploadImage(event);
    }
}

function handleDelegatedSubmit(event: Event) {
    const form = event.target as HTMLFormElement;
    if (!form || form.tagName !== 'FORM') {
        return;
    }
    event.preventDefault();

    switch (form.id) {
        // Teacher Suite
        case 'add-student-form': handleAddStudent(event); break;
        case 'textbook-generator-form': handleTextbookSubmit(event); break;
        case 'report-card-comments-form':
            handleGenericSubmit(event, 'reportCardCommentsState', (values) => {
                return `Generate a constructive, professional report card comment for student ${values.studentName} based on this performance data: "${values.studentPerformance}". Return as a single JSON object with a key "content", containing the formatted comment.`;
            });
            break;
        case 'rubric-generator-form': handleRubricSubmit(event); break;
        case 'lesson-planner-form': handleLessonPlanSubmit(event); break;
        case 'question-generator-form': handleQuestionGeneratorSubmit(event); break;
        case 'lab-report-assistant-form': handleLabReportAssistantSubmit(event); break;
        case 'safety-protocol-generator-form': handleSafetyProtocolSubmit(event); break;
        case 'field-trip-planner-form': handleFieldTripPlannerSubmit(event); break;
        case 'newsletter-generator-form': handleNewsletterSubmit(event); break;
        case 'hypothesis-generator-form': handleHypothesisSubmit(event); break;
        case 'experimental-design-helper-form': handleExperimentalDesignSubmit(event); break;
        case 'experimental-error-analysis-form': handleErrorAnalysisSubmit(event); break;
        case 'assign-to-students-form': handleAssignSubmit(event); break;
        
        // Student Suite
        case 'flashcard-generator-form': handleFlashcardGeneratorSubmit(event); break;
        case 'concept-explainer-form': handleConceptExplainerSubmit(event); break;
        case 'formula-solver-form': handleFormulaSolverSubmit(event); break;
        case 'practice-problems-form': handleStartPracticeSession(event); break;
        case 'practice-answer-form': handlePracticeAnswerSubmit(event); break;
        case 'interactive-tutor-form': handleTutorChatSubmit(event); break;
        case 'three-d-viewer-form': handleThreeDViewerSubmit(event); break;
        case 'dynamic-module-form': handleDynamicModuleSubmit(event); break;
        case 'wild-chat-form': handleWildChatSubmit(event); break;
        case 'viewer-chat-form': handleThreeDViewerChatSubmit(event); break;

        // Modal forms
        case 'help-chat-form': handleHelpChatSubmit(event); break;
    }
}


function switchSuite(suite) {
    setState({ activeSuite: suite });
}

function switchTab(suite, tab) {
    // If switching to the journal, ensure there's no selected entry modal open
    if(tab === 'fieldJournal'){
         setState({ 
            activeTabs: { ...state.activeTabs, [suite]: tab },
            studentSuiteState: { ...state.studentSuiteState, fieldJournalState: { ...state.studentSuiteState.fieldJournalState, isModalOpen: false, selectedEntry: null } },
         });
    } else {
        setState({ activeTabs: { ...state.activeTabs, [suite]: tab } });
    }
    
    // Auto-load data for Exam Prep Center when tab is switched to
    if (tab === 'examPrepCenter' && Object.keys(state.studentSuiteState.examPrepCenterState.exams).length === 0) {
        loadExamPrepData();
    }
}

document.body.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    const suiteBtn = target.closest('.suite-btn');
    const tabBtn = target.closest('.tab-btn');

    if (suiteBtn) {
        switchSuite(suiteBtn.getAttribute('data-suite'));
        return;
    }
    if (tabBtn) {
        switchTab(tabBtn.getAttribute('data-suite'), tabBtn.getAttribute('data-tab'));
        return;
    }
});


// Initial Render
renderApp();
setupEventListeners();
