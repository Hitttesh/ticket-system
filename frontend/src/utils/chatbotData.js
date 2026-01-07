// src/utils/chatbotData.js

export const chatbotData = [
  {
    id: "dashboard",
    title: "Dashboard / Home",
    questions: [
      {
        id: "q1",
        question: "What does the dashboard show?",
        answer:
          "After logging in, you land on the Home page where you can see a summary of your recruitment activity. This includes total assessments created, invited candidates, completed interviews, and shortlisted candidates. You can also quickly create a new assessment from this page."
      },
      {
        id: "q2",
        question: "Why does Invited Candidates show 0 even though I created an assessment?",
        answer:
          "Creating an assessment does not automatically invite candidates. You must open the assessment, click Invite Candidates, add candidate details, and send the invitations."
      }
    ]
  },

  {
    id: "assessments",
    title: "Assessments",
    questions: [
      {
        id: "q3",
        question: "Where can I see all the assessments I created?",
        answer:
          "You can view all the assessments you have created by clicking on Assessments from the top navigation bar. This page displays every assessment along with its current status."
      },
      {
        id: "q4",
        question: "How do I edit an existing assessment?",
        answer:
          "Go to the Assessments section, open the assessment you want to update, click Edit Assessment, make the required changes, and save."
      },
      {
        id: "q5",
        question: "Why is my assessment marked as Published?",
        answer:
          "An assessment marked as Published means it is active and ready to be attempted by candidates once they receive the interview invitation."
      },
      {
        id: "q6",
        question: "Can I export an assessment report?",
        answer:
          "Yes. You can export the assessment report by opening the assessment and clicking on the Export Report option."
      },
      {
        id: "q7",
        question: "Where can I see what skills and questions are added to an assessment?",
        answer:
          "Open the assessment and scroll to the Skill Overview & Questions section to see all skills, difficulty levels, durations, and questions."
      },
      {
        id: "q8",
        question: "How do I add or remove questions from a skill?",
        answer:
          "Click Edit Assessment, go to the questions section, add questions from the available list or remove existing ones, and save the assessment."
      }
    ]
  },

  {
    id: "candidates",
    title: "Candidates & Invitations",
    questions: [
      {
        id: "q9",
        question: "How do I invite a candidate to an assessment?",
        answer:
          "Open the assessment, click Invite Candidates, enter the candidate’s details, and click Send Invite."
      },
      {
        id: "q10",
        question: "How do I upload candidates in bulk?",
        answer:
          "Open the assessment, click Invite Candidates, choose the Bulk Upload CSV or Excel option, upload the file, and send the invitations."
      },
      {
        id: "q11",
        question: "What does On-hold status mean for a candidate?",
        answer:
          "On-hold means the candidate has been invited but has not fully completed the interview yet."
      },
      {
        id: "q12",
        question: "How do I check if a candidate completed the interview?",
        answer:
          "Open the assessment and review the Status column in the Detailed Analytics section."
      },
      {
        id: "q13",
        question: "How do I open a candidate’s detailed profile?",
        answer:
          "Click on Candidates from the top navigation bar and select the required candidate from the list."
      },
      {
        id: "q14",
        question: "Where can I see the candidate’s overall score?",
        answer:
          "The candidate’s overall score is displayed at the top of the candidate profile along with skill-wise progress."
      }
    ]
  },

  {
    id: "analytics",
    title: "Analytics & Reports",
    questions: [
      {
        id: "q15",
        question: "Can I see how many questions the candidate answered?",
        answer:
          "Yes, the candidate profile overview shows how many questions were answered along with skill-wise progress."
      },
      {
        id: "q16",
        question: "Where can I see assessment analytics?",
        answer:
          "Assessment analytics can be viewed by opening the assessment and scrolling to the Detailed Analytics section."
      },
      {
        id: "q17",
        question: "How can I filter candidates by score or status?",
        answer:
          "You can filter candidates using the Status dropdown, Scores dropdown, or the search bar in the Detailed Analytics section."
      },
      {
        id: "q18",
        question: "Where can I see how AI evaluated the candidate?",
        answer:
          "AI evaluation details are available in the AI Analysis section of the candidate profile."
      },
      {
        id: "q19",
        question: "Can I see the candidate’s exact answers?",
        answer:
          "Yes, each question displays the candidate’s answer along with the score, AI verdict, and explanation."
      },
      {
        id: "q20",
        question: "Where can I check proctoring results?",
        answer:
          "Proctoring results are available in the Proctoring Summary section of the candidate profile."
      },
      {
        id: "q21",
        question: "What does 0 / 12 snapshots flagged mean?",
        answer:
          "It means that multiple snapshots were captured during the interview and none showed suspicious activity."
      },
      {
        id: "q22",
        question: "What should I do if the cheating risk is high?",
        answer:
          "Review the flagged snapshots, AI analysis, and transcript, then make a hiring decision based on your organization’s policy."
      },
      {
        id: "q23",
        question: "How do I download a candidate interview report?",
        answer:
          "Open the candidate profile, click View Report, and choose to export the report as PDF, PNG, or CSV."
      },
      {
        id: "q24",
        question: "What data is included in the report?",
        answer:
          "The report includes candidate details, skill difficulty and time allocation, AI evaluation results, proctoring summary, and overall score."
      }
    ]
  },

  {
    id: "settings",
    title: "Settings & User Management",
    questions: [
      {
        id: "q25",
        question: "How do I update company details?",
        answer:
          "Go to Settings, open Company Branding, edit the required information, and save the changes."
      },
      {
        id: "q26",
        question: "How do I change my company logo?",
        answer:
          "Navigate to Settings, open Company Branding, upload a new logo, and click Save."
      },
      {
        id: "q27",
        question: "How do I add another recruiter?",
        answer:
          "Go to Settings, open User Management, click Add User, enter the user details, and save."
      },
      {
        id: "q28",
        question: "Why is my role shown as admin?",
        answer:
          "Your role is shown as admin because you have full access to assessments, candidates, reports, and all platform settings."
      }
    ]
  }
];
