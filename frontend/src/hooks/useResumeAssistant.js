import { useEffect, useRef, useState } from "react";
import { uploadResume } from "../services/resume.service";
import { searchResumeJobs } from "../services/resumeJobService";
import { analyzeATS } from "../services/ats.service";
import { reviewResume } from "../services/review.service";
import { CHAT_STATE } from "../utils/chatState";
import { analyzeSkillGap } from "../services/skillGap.service";
import { generateEmail } from "../services/email.service";
import {
  startInterview as fetchInterviewQuestions,
  answerInterview,
} from "../services/interview.service";


function useResumeAssistant() {
  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);

  const [messages, setMessages] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);

  const [showJobsPopup, setShowJobsPopup] = useState(false);

  const [resume, setResume] = useState(null);
  const [plan, setPlan] = useState(null);
  const [jobs, setJobs] = useState([]);

  const [chatState, setChatState] = useState(CHAT_STATE.WELCOME);
  const [selectedAction, setSelectedAction] = useState(null);

  const [input, setInput] = useState("");

  const [interviewLevel, setInterviewLevel] = useState(null);
  const [interviewQuestions, setInterviewQuestions] = useState([]);
  const [interviewIndex, setInterviewIndex] = useState(0);
  const [interviewResults, setInterviewResults] = useState([]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  const uploadResumeHandler = async (file) => {
    if (!file) return;

    setSelectedFile(file);

    setMessages([
      {
        id: crypto.randomUUID(),
        type: "user",
        fileName: file.name,
      },

    ]);

    setChatState(CHAT_STATE.UPLOADING);

    try {
      const response = await uploadResume(file);

      if (!response.success) {
        throw new Error(response.message);
      }

      setChatState(CHAT_STATE.ANALYZING);

      setTimeout(() => {
        setResume(response.resume);
        setPlan(response.plan);

        setMessages((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            type: "assistant",
            text: `🎉 Resume analyzed successfully!

            What would you like me to help you with?`,
          },
        ]);

        setChatState(CHAT_STATE.ACTIONS);
      }, 1000);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          type: "assistant",
          text:
            error.response?.data?.message ||
            error.message ||
            "Failed to analyze resume.",
        },
      ]);

      setChatState(CHAT_STATE.WELCOME);
    }
  };

  const selectAction = async (action) => {
    setSelectedAction(action.value);

    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        type: "user",
        text: action.title,
      },
    ]);

    switch (action.value) {
      case "find-jobs":
        setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            {
              id: crypto.randomUUID(),
              type: "assistant",
              text: "📍 Which city would you like to search jobs in?",
            },
          ]);
        }, 1000);

        setChatState(CHAT_STATE.ASK_LOCATION);
        break;

      case "ats":
        setChatState(CHAT_STATE.ANALYZING_ATS);

        try {
          const response = await analyzeATS(resume);

          const analysis = response.analysis;


          // wait before showing result
          await new Promise((resolve) =>
            setTimeout(resolve, 1500)
          );

          const sections = [
            "score",
            "summary",
            "categories",
            "strengths",
            "improvements",
          ];

          for (const section of sections) {
            setMessages((prev) => [
              ...prev,
              {
                id: crypto.randomUUID(),
                type: "assistant",

                card: "ats",
                section,

                data: analysis,
              },
            ]);

            await new Promise((resolve) =>
              setTimeout(resolve, 800)
            );
          }

          setChatState(CHAT_STATE.ACTIONS);
        } catch (error) {
          console.error(error);

          setMessages((prev) => [
            ...prev,
            {
              id: crypto.randomUUID(),
              type: "assistant",
              text: "❌ Failed to analyze ATS score.",
            },
          ]);
          setChatState(CHAT_STATE.ACTIONS);
        }

        break;

      case "resume-review":
        setChatState(CHAT_STATE.RESUME_REVIEW);

        try {
          const response = await reviewResume(resume);

          console.log(response)

          const review = response.review;

          await new Promise((resolve) =>
            setTimeout(resolve, 1500)
          );

          setChatState(CHAT_STATE.ACTIONS);

          const sections = [
            "overall",
            "education",
            "skills",
            "projects",
            "experience",
            "weaknesses",
            "suggestions",
          ];

          for (const section of sections) {
            console.log("Adding section:", section);
            setMessages((prev) => [
              ...prev,
              {
                id: crypto.randomUUID(),
                type: "assistant",
                card: "review",
                section,
                data: review,
              },
            ]);

            await new Promise((resolve) =>
              setTimeout(resolve, 700)
            );
          }
        } catch (error) {
          console.error(error);

          setChatState(CHAT_STATE.ACTIONS);

          setMessages((prev) => [
            ...prev,
            {
              id: crypto.randomUUID(),
              type: "assistant",
              text: "❌ Failed to review resume.",
            },
          ]);
        }

        break;

      case "skill-gap":
        setChatState(CHAT_STATE.SKILL_GAP);

        try {
          const response = await analyzeSkillGap(resume);

          const skillGap = response.skillGap;

          const sections = [
            "summary",
            "target-role",
            "missing-skills",
            "roadmap",
            "projects",
            "preparation",
          ];
          for (const section of sections) {
            setMessages((prev) => [
              ...prev,
              {
                id: crypto.randomUUID(),
                type: "assistant",
                card: "skill-gap",
                section,
                data: skillGap,
              },
            ]);

            await new Promise((resolve) =>
              setTimeout(resolve, 700)
            );
          }

          setChatState(CHAT_STATE.ACTIONS);
        } catch (error) {
          console.log("skill-gap error :- ", error);
          setMessages((prev) => [
            ...prev,
            {
              id: crypto.randomUUID(),
              type: "assistant",
              text: "❌ Failed to analyze skill gap.",
            },
          ]);

          setChatState(CHAT_STATE.ACTIONS);
        }

        break;

      case "email":
        setMessages((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            type: "assistant",
            text: "📧 Paste the job description below (or type 'skip' to write the email using just your resume).",
          },
        ]);

        setChatState(CHAT_STATE.EMAIL_ASK_JD);
        break;

      case "interview-prep":
        setMessages((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            type: "assistant",
            text: "🎤 Let's practice for your interview! Choose a mode to begin:",
          },
          {
            id: crypto.randomUUID(),
            type: "assistant",
            card: "interview-level",
            data: {},
          },
        ]);

        setChatState(CHAT_STATE.INTERVIEW_LEVEL);
        break;
    }
  };

  const submitJobDescription = async () => {
    if (!input.trim()) return;

    const raw = input.trim();
    const jobDescription = raw.toLowerCase() === "skip" ? "" : raw;

    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        type: "user",
        text: jobDescription ? "Job description provided." : "Skip",
      },
    ]);

    setInput("");

    setChatState(CHAT_STATE.GENERATING_EMAIL);

    try {
      const response = await generateEmail(resume, jobDescription);

      if (!response.success) {
        throw new Error(response.message);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          type: "assistant",
          card: "email",
          section: "preview",
          data: response.email,
        },
      ]);

      setChatState(CHAT_STATE.ACTIONS);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          type: "assistant",
          text:
            error.response?.data?.message ||
            error.message ||
            "❌ Failed to generate email.",
        },
      ]);

      setChatState(CHAT_STATE.ACTIONS);
    }
  };

  const startInterview = async (level) => {
    setSelectedAction("interview-prep");
    setInterviewLevel(level);
    setInterviewQuestions([]);
    setInterviewResults([]);
    setInterviewIndex(0);

    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        type: "user",
        text: level === "mcq" ? "MCQ Test (Beginner)" : "Typing Test",
      },
    ]);

    setChatState(CHAT_STATE.INTERVIEW_STARTING);

    try {
      const response = await fetchInterviewQuestions(resume, level);

      if (!response.success) {
        throw new Error(response.message);
      }

      const questions = response.questions;

      setInterviewQuestions(questions);
      setInterviewIndex(0);

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          type: "assistant",
          card: "interview-question",
          data: {
            level,
            question: questions[0],
            index: 0,
            total: questions.length,
          },
        },
      ]);

      setChatState(
        level === "mcq"
          ? CHAT_STATE.INTERVIEW_ASKING_MCQ
          : CHAT_STATE.INTERVIEW_ASKING_TYPING,
      );
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          type: "assistant",
          text:
            error.response?.data?.message ||
            error.message ||
            "❌ Failed to start interview.",
        },
      ]);

      setChatState(CHAT_STATE.ACTIONS);
    }
  };

  const showNextInterviewQuestion = (questions, index, level, results) => {
    const nextIndex = index + 1;

    if (nextIndex >= questions.length) {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          type: "assistant",
          card: "interview-summary",
          data: {
            level,
            results,
          },
        },
      ]);

      setChatState(CHAT_STATE.INTERVIEW_DONE);
      setTimeout(() => {
        setChatState(CHAT_STATE.ACTIONS);
      }, 1500);

      return;
    }

    setInterviewIndex(nextIndex);

    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        type: "assistant",
        card: "interview-question",
        data: {
          level,
          question: questions[nextIndex],
          index: nextIndex,
          total: questions.length,
        },
      },
    ]);

    setChatState(
      level === "mcq"
        ? CHAT_STATE.INTERVIEW_ASKING_MCQ
        : CHAT_STATE.INTERVIEW_ASKING_TYPING,
    );
  };

  const submitInterviewAnswer = async (answer) => {
    if (!answer.trim()) return;

    const question = interviewQuestions[interviewIndex];
    if (!question) return;

    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        type: "user",
        text: answer.trim(),
      },
    ]);

    setChatState(CHAT_STATE.INTERVIEW_EVALUATING);

    try {
      const response = await answerInterview(
        interviewLevel,
        question,
        answer.trim(),
      );

      if (!response.success) {
        throw new Error(response.message);
      }

      const result = {
        ...response.result,
        question: question.question,
      };

      const updatedResults = [...interviewResults, result];
      setInterviewResults(updatedResults);

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          type: "assistant",
          card: "interview-feedback",
          data: result,
          level: interviewLevel,
        },
      ]);

      await new Promise((resolve) => setTimeout(resolve, 1200));

      showNextInterviewQuestion(
        interviewQuestions,
        interviewIndex,
        interviewLevel,
        updatedResults,
      );
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          type: "assistant",
          text:
            error.response?.data?.message ||
            error.message ||
            "❌ Failed to evaluate answer.",
        },
      ]);

      setChatState(
        interviewLevel === "mcq"
          ? CHAT_STATE.INTERVIEW_ASKING_MCQ
          : CHAT_STATE.INTERVIEW_ASKING_TYPING,
      );
    }
  };

  const submitMcqAnswer = (option) => {
    submitInterviewAnswer(option);
  };

  const submitTypedAnswer = () => {
    submitInterviewAnswer(input);
    setInput("");
  };

  const restartInterview = () => {
    setInterviewLevel(null);
    setInterviewQuestions([]);
    setInterviewIndex(0);
    setInterviewResults([]);

    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        type: "assistant",
        text: "🎤 Let's practice again! Choose a mode to begin:",
      },
      {
        id: crypto.randomUUID(),
        type: "assistant",
        card: "interview-level",
        data: {},
      },
    ]);

    setChatState(CHAT_STATE.INTERVIEW_LEVEL);
  };

  const submitLocation = async () => {
    if (!input.trim()) return;

    const city = input.trim();

    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        type: "user",
        text: city,
      },
    ]);

    setInput("");

    setChatState(CHAT_STATE.SEARCHING_JOBS);

    try {
      const response = await searchResumeJobs({
        location: city,
        plan: plan,
      });
      if (!response.success) {
        throw new Error(response.message);
      }

      setJobs(response.jobs);

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          type: "assistant",
          text: `🎉 I found ${response.jobs.length} matching jobs in ${city}.`,
          showJobsButton: true,
        },
      ]);

      setChatState(CHAT_STATE.SHOW_JOBS);
      setTimeout(() => {
        setChatState(CHAT_STATE.ACTIONS);
      }, 1000);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          type: "assistant",
          text:
            error.response?.data?.message ||
            error.message ||
            "Failed to search jobs.",
        },
      ]);

      setChatState(CHAT_STATE.ACTIONS);
    }
  };

  return {
    messages,
    setMessages,

    selectedFile,
    setSelectedFile,

    chatState,
    setChatState,

    selectedAction,

    input,
    setInput,

    fileInputRef,
    messagesEndRef,

    openFilePicker,
    uploadResume: uploadResumeHandler,

    selectAction,

    submitLocation,

    submitJobDescription,

    startInterview,
    submitMcqAnswer,
    submitTypedAnswer,
    restartInterview,

    interviewLevel,
    interviewQuestions,
    interviewIndex,
    interviewResults,

    showJobsPopup,
    setShowJobsPopup,

    resume,
    plan,
    jobs,

  };
}

export default useResumeAssistant;
