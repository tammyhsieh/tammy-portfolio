// 作品內容都在這個檔案。改完存檔，重新整理瀏覽器即可。
// 陣列順序 = 作品總覽順序，「Next project」會自動串接。欄位說明見 README.md。
window.PROJECTS = [
  {
    "id": "xhis",
    "name": "xHIS",
    "headline": "An AI-driven hospital information system",
    "tag": "Healthcare SaaS",
    "color": "#3b46f1",
    "cover": "img/cover_xhis.jpg",
    "stat": {
      "number": "18 of 54",
      "label": "functions I own"
    },
    "meta": {
      "Project type": "SaaS platform",
      "Timeline": "2022 onward",
      "Status": "In use at 1 hospital",
      "My role": "Product designer, 8 major functions"
    },
    "sections": [
      {
        "title": "Overview",
        "text": [
          "An AI-driven healthcare platform. I helped take the outpatient system from design into daily use by medical staff.",
          "I own 18 of 54 functions, including platform-wide improvements such as personal preferences and two of the most complex modules, Prescription and Chemotherapy.",
          "Every decision balances four goals: simpler operation, higher efficiency, patient safety and insurance claim review."
        ]
      },
      {
        "title": "Challenge: too many pop-ups",
        "list": [
          "Classified error types (global, single item, reminder, warning, auto-conversion) and gave each its own display and interaction pattern.",
          "Created five reminder types, including “inline error” and “widget inline”, to show whether attention is needed."
        ]
      },
      {
        "title": "Challenge: low contrast",
        "list": [
          "Users said contrast was too low and their eyes felt sore.",
          "Added a high contrast mode, checked color tokens with APCA, and used CSS filters to adjust overall contrast for different hardware and users."
        ]
      },
      {
        "title": "Results",
        "stats": [
          {
            "number": "30%",
            "label": "fewer interruptions"
          }
        ]
      },
      {
        "title": "Screens",
        "images": [
          {
            "src": "img/xhis_alert.jpg",
            "caption": "Reminder types by intrusion level"
          },
          {
            "src": "img/xhis_contrast.jpg",
            "caption": "Checking base colors and adjusting overall contrast"
          }
        ]
      }
    ]
  },
  {
    "id": "icd",
    "name": "AI ICD",
    "headline": "AI diagnosis coding inside the doctor’s workflow",
    "tag": "Healthcare SaaS",
    "color": "#0f9d6e",
    "cover": "img/cover_icd.jpg",
    "stat": {
      "number": "7",
      "label": "hospitals using it"
    },
    "meta": {
      "Project type": "SaaS",
      "Timeline": "2020 onward",
      "Status": "In use at 7 hospitals",
      "My role": "Product designer"
    },
    "sections": [
      {
        "title": "Overview",
        "text": [
          "ICD is the standard classification for diagnoses. AI ICD reads SOAP notes and suggests codes that physicians can select directly.",
          "Faster, more accurate coding helps prevent billing errors and wasted resources.",
          "I led 4+ usability tests and 10+ user interviews, confirmed requirements, then carried the work from information architecture and interaction design through acceptance testing and feedback."
        ]
      },
      {
        "title": "Getting doctors to use it",
        "list": [
          "The feature sits inside the hospital system and needs an extra click.",
          "Highlighted missing AI-recommended diagnosis codes at the entry point.",
          "Added a flashing reminder for suggestions with over 90% AI precision."
        ]
      },
      {
        "title": "Getting coders to use it",
        "list": [
          "Showed up front how an added diagnosis affects the claim amount.",
          "Charted gains and losses in the inpatient system and offered ways to optimize them."
        ]
      },
      {
        "title": "Screens",
        "images": [
          {
            "src": "img/icd_button.gif",
            "caption": "Entry button that flags AI suggestions"
          },
          {
            "src": "img/icd_highlight.jpg",
            "caption": "High precision suggestions highlighted"
          },
          {
            "src": "img/icd_coder1.jpg",
            "caption": "Coder view showing the effect on claim weight"
          },
          {
            "src": "img/icd_coder2.jpg",
            "caption": "Inpatient gains and losses with options"
          }
        ]
      }
    ]
  },
  {
    "id": "crm",
    "name": "CRM App",
    "headline": "A smoother patient journey for Cheng Hsin Hospital",
    "tag": "Mobile app",
    "color": "#ff5a36",
    "cover": "img/crm_grid.jpg",
    "stat": {
      "number": "13,000",
      "label": "monthly active users"
    },
    "meta": {
      "Project type": "Mobile app",
      "Timeline": "2021 onward",
      "Status": "In use at 1 hospital",
      "My role": "Product designer"
    },
    "sections": [
      {
        "title": "Overview",
        "text": [
          "An app that improves the patient journey, from choosing a doctor and recording symptoms before a visit to booking chronic prescription refills.",
          "I designed the first version: appointment booking, AI-recommended booking, and pre-visit intake by voice or form.",
          "I built a design system to speed up development and keep the product consistent."
        ]
      },
      {
        "title": "Challenge: patients don’t know which department to book",
        "list": [
          "Mapped the existing service to find the gap.",
          "Recommended departments and physicians based on body part and symptoms.",
          "Let patients answer by voice before the visit, so doctors understand their condition."
        ]
      },
      {
        "title": "Results",
        "stats": [
          {
            "number": "13,000",
            "label": "monthly active users"
          }
        ]
      },
      {
        "title": "Screens",
        "images": [
          {
            "src": "img/crm_app1.jpg",
            "caption": "Appointment booking flow"
          },
          {
            "src": "img/crm_app2.jpg",
            "caption": "Voice-based pre-visit intake"
          }
        ]
      }
    ]
  },
  {
    "id": "rules",
    "name": "Rule Editor",
    "headline": "Hospital rules, built without code",
    "tag": "Healthcare SaaS",
    "color": "#3a3d52",
    "cover": "img/rules_main.png",
    "stat": {
      "number": "16,000+",
      "label": "rules created"
    },
    "meta": {
      "Project type": "SaaS",
      "Timeline": "2022 onward",
      "Status": "Internal use",
      "My role": "Product designer"
    },
    "sections": [
      {
        "title": "Overview",
        "text": [
          "Insurance review and patient safety depend on hundreds of rules. I designed a tool that lets people without coding skills create them quickly.",
          "The first no-code method in-house, built to be readable, easy to use and easy to manage."
        ]
      },
      {
        "title": "Challenge: cover every condition and result",
        "list": [
          "Condition components: if, else if and else.",
          "Compound conditions built from single conditions with and / or.",
          "Math functions, including rounding.",
          "Variables for quickly creating or editing identical conditions."
        ]
      },
      {
        "title": "Results",
        "stats": [
          {
            "number": "16,000+",
            "label": "rules created"
          },
          {
            "number": "6.5 min",
            "label": "to create a new rule"
          }
        ]
      },
      {
        "title": "Screens",
        "images": [
          {
            "src": "img/rules_flow.gif",
            "caption": "Building if, else if and else"
          },
          {
            "src": "img/rules_andor.gif",
            "caption": "Compound conditions with and / or"
          },
          {
            "src": "img/rules_math.png",
            "caption": "Math functions"
          },
          {
            "src": "img/rules_vars.png",
            "caption": "Variables"
          }
        ]
      }
    ]
  },
  {
    "id": "manager",
    "name": "Manager App",
    "headline": "Managing interactive displays from a phone",
    "tag": "Mobile app",
    "color": "#6d3df5",
    "cover": "img/cover_manager.jpg",
    "meta": {
      "Project type": "Mobile app"
    },
    "sections": [
      {
        "title": "Overview",
        "text": [
          "A mobile app that manages interactive flat panels (IFPs) remotely, controlling content, settings and display functions.",
          "The interface adapts to different phone sizes and follows a task-oriented design to streamline workflows."
        ]
      }
    ]
  },
  {
    "id": "mesh",
    "name": "Mesh",
    "headline": "One console for office devices",
    "tag": "Enterprise SaaS",
    "color": "#0077c8",
    "cover": "",
    "sections": [
      {
        "title": "Overview",
        "text": [
          "An admin console for managing office devices.",
          "The full case study is coming soon."
        ]
      }
    ]
  },
  {
    "id": "aecoplus",
    "name": "Aecoplus",
    "headline": "Aecoplus",
    "tag": "Case study coming soon",
    "color": "#e0a100",
    "cover": "",
    "sections": [
      {
        "title": "Overview",
        "text": [
          "Case study coming soon."
        ]
      }
    ]
  },
  {
    "id": "platform",
    "name": "Company Platform",
    "headline": "Managing and updating electronic tags",
    "tag": "IoT back office",
    "color": "#333333",
    "cover": "",
    "sections": [
      {
        "title": "Overview",
        "text": [
          "A back office for managing electronic tag devices and pushing content to them.",
          "The full case study is coming soon."
        ]
      }
    ]
  }
];
