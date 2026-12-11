// 作品內容都在這個檔案。改完存檔，重新整理瀏覽器即可。
// 陣列順序 = 作品總覽順序，「Next project」會自動串接。欄位說明見 README.md。
window.PROJECTS = [
  {
    "id": "xhis",
    "name": "xHIS",
    "headline": {
      "zh": "AI 驅動的醫院資訊系統",
      "en": "An AI-driven hospital information system"
    },
    "tag": {
      "zh": "醫療 SaaS",
      "en": "Healthcare SaaS"
    },
    "color": "#3b46f1",
    "cover": "img/cover_xhis.jpg",
    "stat": {
      "number": "18 of 54",
      "label": {
        "zh": "項功能由我負責",
        "en": "functions I own"
      }
    },
    "meta": [
      {
        "label": {
          "zh": "專案類型",
          "en": "Project type"
        },
        "value": {
          "zh": "SaaS 平台",
          "en": "SaaS platform"
        }
      },
      {
        "label": {
          "zh": "期間",
          "en": "Timeline"
        },
        "value": {
          "zh": "2022 年至今",
          "en": "2022 onward"
        }
      },
      {
        "label": {
          "zh": "現況",
          "en": "Status"
        },
        "value": {
          "zh": "1 家醫院使用中",
          "en": "In use at 1 hospital"
        }
      },
      {
        "label": {
          "zh": "我的角色",
          "en": "My role"
        },
        "value": {
          "zh": "產品設計師，負責 8 項主要功能",
          "en": "Product designer, 8 major functions"
        }
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "摘要",
          "en": "Summary"
        },
        "text": [
          {
            "zh": "重新設計 AI 驅動醫院資訊系統的提醒與對比，讓干擾減少 30%。",
            "en": "Redesigned reminders and contrast in an AI-driven hospital system, with 30% fewer interruptions."
          }
        ],
        "stats": [
          {
            "number": {
              "zh": "18／54",
              "en": "18 of 54"
            },
            "label": {
              "zh": "項功能由我負責",
              "en": "functions I own"
            }
          },
          {
            "number": "30%",
            "label": {
              "zh": "干擾減少",
              "en": "fewer interruptions"
            }
          }
        ]
      },
      {
        "title": {
          "zh": "背景與角色",
          "en": "Context and role"
        },
        "text": [
          {
            "zh": "AI 驅動的醫療平台。我參與將門診系統從設計推進到醫護人員日常使用。",
            "en": "An AI-driven healthcare platform. I helped take the outpatient system from design into daily use by medical staff."
          },
          {
            "zh": "54 項功能中我負責 18 項，包含個人化設定等全平台優化，以及最複雜的兩個模組：處方與化療。",
            "en": "I own 18 of 54 functions, including platform-wide improvements such as personal preferences and two of the most complex modules, Prescription and Chemotherapy."
          }
        ]
      },
      {
        "title": {
          "zh": "問題",
          "en": "Problem"
        },
        "groups": [
          {
            "title": {
              "zh": "彈跳視窗太多",
              "en": "Too many pop-ups"
            },
            "text": [
              {
                "zh": "彈跳視窗不斷打斷醫護人員。",
                "en": "Pop-ups kept interrupting clinicians."
              }
            ]
          },
          {
            "title": {
              "zh": "對比不足",
              "en": "Low contrast"
            },
            "list": [
              {
                "zh": "使用者反映對比太低、眼睛痠痛。",
                "en": "Users said contrast was too low and their eyes felt sore."
              }
            ]
          }
        ]
      },
      {
        "title": {
          "zh": "限制",
          "en": "Constraints"
        },
        "text": [
          {
            "zh": "每個決策都要兼顧四個目標：操作更簡單、效率更高、病人安全與健保審查。",
            "en": "Every decision balances four goals: simpler operation, higher efficiency, patient safety and insurance claim review."
          }
        ]
      },
      {
        "title": {
          "zh": "過程與取捨",
          "en": "Process and trade-offs"
        },
        "groups": [
          {
            "title": {
              "zh": "彈跳視窗太多",
              "en": "Too many pop-ups"
            },
            "list": [
              {
                "zh": "將錯誤分類（全域、單一項目、提醒、警告、自動轉換），各自定義呈現與互動方式。",
                "en": "Classified error types (global, single item, reminder, warning, auto-conversion) and gave each its own display and interaction pattern."
              }
            ]
          }
        ]
      },
      {
        "title": {
          "zh": "解法",
          "en": "Solution"
        },
        "groups": [
          {
            "title": {
              "zh": "彈跳視窗太多",
              "en": "Too many pop-ups"
            },
            "list": [
              {
                "zh": "設計 5 種提醒樣式（含「inline error」與「widget inline」），讓使用者一眼看出是否需要處理。",
                "en": "Created five reminder types, including “inline error” and “widget inline”, to show whether attention is needed."
              }
            ],
            "images": [
              {
                "src": "img/xhis_alert.jpg",
                "caption": {
                  "zh": "依干擾程度區分的提醒類型",
                  "en": "Reminder types by intrusion level"
                }
              }
            ]
          },
          {
            "title": {
              "zh": "對比不足",
              "en": "Low contrast"
            },
            "list": [
              {
                "zh": "新增高對比模式，以 APCA 檢核色彩 token，並用 CSS 濾鏡依硬體與使用者調整整體對比。",
                "en": "Added a high contrast mode, checked color tokens with APCA, and used CSS filters to adjust overall contrast for different hardware and users."
              }
            ],
            "images": [
              {
                "src": "img/xhis_contrast.jpg",
                "caption": {
                  "zh": "檢核基礎色並調整整體對比",
                  "en": "Checking base colors and adjusting overall contrast"
                }
              }
            ]
          }
        ]
      },
      {
        "title": {
          "zh": "成果",
          "en": "Results"
        },
        "stats": [
          {
            "number": "30%",
            "label": {
              "zh": "干擾減少",
              "en": "fewer interruptions"
            }
          }
        ]
      },
      {
        "title": {
          "zh": "回顧",
          "en": "Reflection"
        },
        "draft": true,
        "text": [
          {
            "zh": "如果重做，會改什麼？學到什麼？",
            "en": "What would you change next time? What did you learn?"
          }
        ]
      }
    ]
  },
  {
    "id": "icd",
    "name": "AI ICD",
    "headline": {
      "zh": "融入醫師看診流程的 AI 診斷編碼",
      "en": "AI diagnosis coding inside the doctor’s workflow"
    },
    "tag": {
      "zh": "醫療 SaaS",
      "en": "Healthcare SaaS"
    },
    "color": "#0f9d6e",
    "cover": "img/cover_icd.jpg",
    "stat": {
      "number": "7",
      "label": {
        "zh": "家醫院使用中",
        "en": "hospitals using it"
      }
    },
    "meta": [
      {
        "label": {
          "zh": "專案類型",
          "en": "Project type"
        },
        "value": "SaaS"
      },
      {
        "label": {
          "zh": "期間",
          "en": "Timeline"
        },
        "value": {
          "zh": "2020 年至今",
          "en": "2020 onward"
        }
      },
      {
        "label": {
          "zh": "現況",
          "en": "Status"
        },
        "value": {
          "zh": "7 家醫院使用中",
          "en": "In use at 7 hospitals"
        }
      },
      {
        "label": {
          "zh": "我的角色",
          "en": "My role"
        },
        "value": {
          "zh": "產品設計師",
          "en": "Product designer"
        }
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "摘要",
          "en": "Summary"
        },
        "text": [
          {
            "zh": "把 AI 診斷編碼放進醫師看診流程，目前 7 家醫院使用中。",
            "en": "Brought AI diagnosis coding into the doctor’s workflow, now in use at 7 hospitals."
          }
        ],
        "stats": [
          {
            "number": "7",
            "label": {
              "zh": "家醫院使用中",
              "en": "hospitals using it"
            }
          }
        ]
      },
      {
        "title": {
          "zh": "背景與角色",
          "en": "Context and role"
        },
        "text": [
          {
            "zh": "ICD 是國際通用的疾病診斷分類。AI ICD 讀取 SOAP 病歷並建議代碼，醫師可直接點選。",
            "en": "ICD is the standard classification for diagnoses. AI ICD reads SOAP notes and suggests codes that physicians can select directly."
          },
          {
            "zh": "編碼更快更準，有助於避免申報錯誤與資源浪費。",
            "en": "Faster, more accurate coding helps prevent billing errors and wasted resources."
          }
        ]
      },
      {
        "title": {
          "zh": "問題",
          "en": "Problem"
        },
        "groups": [
          {
            "title": {
              "zh": "讓醫師願意使用",
              "en": "Getting doctors to use it"
            },
            "list": [
              {
                "zh": "功能嵌在醫院系統內，需要多點一下才會開啟。",
                "en": "The feature sits inside the hospital system and needs an extra click."
              }
            ]
          }
        ]
      },
      {
        "title": {
          "zh": "限制",
          "en": "Constraints"
        },
        "draft": true,
        "text": [
          {
            "zh": "有哪些法規、健保審查、舊系統或時程限制？",
            "en": "What limits did regulation, insurance review, legacy systems or schedule set?"
          }
        ]
      },
      {
        "title": {
          "zh": "過程與取捨",
          "en": "Process and trade-offs"
        },
        "text": [
          {
            "zh": "我主導 4 場以上易用性測試與 10 場以上使用者訪談，確認需求後，從資訊架構、互動設計一路做到驗收與回饋。",
            "en": "I led 4+ usability tests and 10+ user interviews, confirmed requirements, then carried the work from information architecture and interaction design through acceptance testing and feedback."
          }
        ]
      },
      {
        "title": {
          "zh": "解法",
          "en": "Solution"
        },
        "groups": [
          {
            "title": {
              "zh": "讓醫師願意使用",
              "en": "Getting doctors to use it"
            },
            "list": [
              {
                "zh": "在入口標示 AI 建議但尚未填入的診斷碼。",
                "en": "Highlighted missing AI-recommended diagnosis codes at the entry point."
              },
              {
                "zh": "AI 精準度超過 90% 的建議以閃爍提示。",
                "en": "Added a flashing reminder for suggestions with over 90% AI precision."
              }
            ],
            "images": [
              {
                "src": "img/icd_button.gif",
                "caption": {
                  "zh": "提示有 AI 建議的入口按鈕",
                  "en": "Entry button that flags AI suggestions"
                }
              },
              {
                "src": "img/icd_highlight.jpg",
                "caption": {
                  "zh": "高精準度建議的醒目標示",
                  "en": "High precision suggestions highlighted"
                }
              }
            ]
          },
          {
            "title": {
              "zh": "讓疾病分類人員願意使用",
              "en": "Getting coders to use it"
            },
            "list": [
              {
                "zh": "直接呈現新增診斷對申報金額的影響。",
                "en": "Showed up front how an added diagnosis affects the claim amount."
              },
              {
                "zh": "在住院系統以圖表呈現盈虧，並提供優化方式。",
                "en": "Charted gains and losses in the inpatient system and offered ways to optimize them."
              }
            ],
            "images": [
              {
                "src": "img/icd_coder1.jpg",
                "caption": {
                  "zh": "疾分人員端：對權重的影響",
                  "en": "Coder view showing the effect on claim weight"
                }
              },
              {
                "src": "img/icd_coder2.jpg",
                "caption": {
                  "zh": "住院盈虧與調整選項",
                  "en": "Inpatient gains and losses with options"
                }
              }
            ]
          }
        ]
      },
      {
        "title": {
          "zh": "成果",
          "en": "Results"
        },
        "stats": [
          {
            "number": "7",
            "label": {
              "zh": "家醫院使用中",
              "en": "hospitals using it"
            }
          }
        ]
      },
      {
        "title": {
          "zh": "回顧",
          "en": "Reflection"
        },
        "draft": true,
        "text": [
          {
            "zh": "如果重做，會改什麼？學到什麼？",
            "en": "What would you change next time? What did you learn?"
          }
        ]
      }
    ]
  },
  {
    "id": "crm",
    "name": "CRM App",
    "headline": {
      "zh": "讓振興醫院的就診旅程更順暢",
      "en": "A smoother patient journey for Cheng Hsin Hospital"
    },
    "tag": {
      "zh": "行動應用",
      "en": "Mobile app"
    },
    "color": "#ff5a36",
    "cover": "img/crm_grid.jpg",
    "stat": {
      "number": "13,000",
      "label": {
        "zh": "每月活躍使用者",
        "en": "monthly active users"
      }
    },
    "meta": [
      {
        "label": {
          "zh": "專案類型",
          "en": "Project type"
        },
        "value": {
          "zh": "行動應用",
          "en": "Mobile app"
        }
      },
      {
        "label": {
          "zh": "期間",
          "en": "Timeline"
        },
        "value": {
          "zh": "2021 年至今",
          "en": "2021 onward"
        }
      },
      {
        "label": {
          "zh": "現況",
          "en": "Status"
        },
        "value": {
          "zh": "1 家醫院使用中",
          "en": "In use at 1 hospital"
        }
      },
      {
        "label": {
          "zh": "我的角色",
          "en": "My role"
        },
        "value": {
          "zh": "產品設計師",
          "en": "Product designer"
        }
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "摘要",
          "en": "Summary"
        },
        "text": [
          {
            "zh": "改善就診旅程的 App，每月 13,000 名活躍使用者。",
            "en": "An app that improves the patient journey, with 13,000 monthly active users."
          }
        ],
        "stats": [
          {
            "number": "13,000",
            "label": {
              "zh": "每月活躍使用者",
              "en": "monthly active users"
            }
          }
        ]
      },
      {
        "title": {
          "zh": "背景與角色",
          "en": "Context and role"
        },
        "text": [
          {
            "zh": "改善就診旅程的 App：從選擇醫師、看診前記錄症狀，到預約慢性處方箋領藥。",
            "en": "An app that improves the patient journey, from choosing a doctor and recording symptoms before a visit to booking chronic prescription refills."
          },
          {
            "zh": "我設計第一版功能：掛號、AI 推薦掛號，以及語音與表單預問診。",
            "en": "I designed the first version: appointment booking, AI-recommended booking, and pre-visit intake by voice or form."
          },
          {
            "zh": "我建立設計系統，加快開發速度並維持產品一致性。",
            "en": "I built a design system to speed up development and keep the product consistent."
          }
        ]
      },
      {
        "title": {
          "zh": "問題",
          "en": "Problem"
        },
        "groups": [
          {
            "title": {
              "zh": "病人不知道該掛哪一科",
              "en": "Patients don’t know which department to book"
            },
            "list": [
              {
                "zh": "盤點現有服務流程找出缺口。",
                "en": "Mapped the existing service to find the gap."
              }
            ]
          }
        ]
      },
      {
        "title": {
          "zh": "解法",
          "en": "Solution"
        },
        "list": [
          {
            "zh": "依部位與症狀推薦科別與醫師。",
            "en": "Recommended departments and physicians based on body part and symptoms."
          },
          {
            "zh": "讓病人看診前用語音回答，醫師能事先掌握病況。",
            "en": "Let patients answer by voice before the visit, so doctors understand their condition."
          }
        ],
        "images": [
          {
            "src": "img/crm_app1.jpg",
            "caption": {
              "zh": "掛號流程",
              "en": "Appointment booking flow"
            }
          },
          {
            "src": "img/crm_app2.jpg",
            "caption": {
              "zh": "語音預問診",
              "en": "Voice-based pre-visit intake"
            }
          }
        ]
      },
      {
        "title": {
          "zh": "成果",
          "en": "Results"
        },
        "stats": [
          {
            "number": "13,000",
            "label": {
              "zh": "每月活躍使用者",
              "en": "monthly active users"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "rules",
    "name": "Rule Editor",
    "headline": {
      "zh": "不寫程式就能建立醫院規則",
      "en": "Hospital rules, built without code"
    },
    "tag": {
      "zh": "醫療 SaaS",
      "en": "Healthcare SaaS"
    },
    "color": "#3a3d52",
    "cover": "img/rules_main.png",
    "stat": {
      "number": "16,000+",
      "label": {
        "zh": "條已建立的規則",
        "en": "rules created"
      }
    },
    "meta": [
      {
        "label": {
          "zh": "專案類型",
          "en": "Project type"
        },
        "value": "SaaS"
      },
      {
        "label": {
          "zh": "期間",
          "en": "Timeline"
        },
        "value": {
          "zh": "2022 年至今",
          "en": "2022 onward"
        }
      },
      {
        "label": {
          "zh": "現況",
          "en": "Status"
        },
        "value": {
          "zh": "內部使用",
          "en": "Internal use"
        }
      },
      {
        "label": {
          "zh": "我的角色",
          "en": "My role"
        },
        "value": {
          "zh": "產品設計師",
          "en": "Product designer"
        }
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "摘要",
          "en": "Summary"
        },
        "text": [
          {
            "zh": "讓不會寫程式的人也能建立醫院規則的無程式碼工具。",
            "en": "A no-code tool that lets people without coding skills build hospital rules."
          }
        ],
        "stats": [
          {
            "number": "16,000+",
            "label": {
              "zh": "條已建立的規則",
              "en": "rules created"
            }
          },
          {
            "number": {
              "zh": "6.5 分鐘",
              "en": "6.5 min"
            },
            "label": {
              "zh": "建立一條新規則",
              "en": "to create a new rule"
            }
          }
        ]
      },
      {
        "title": {
          "zh": "背景與角色",
          "en": "Context and role"
        },
        "text": [
          {
            "zh": "公司內第一套無程式碼的規則建立方式，兼顧可讀性、易用性與易管理。",
            "en": "The first no-code method in-house, built to be readable, easy to use and easy to manage."
          }
        ]
      },
      {
        "title": {
          "zh": "問題",
          "en": "Problem"
        },
        "text": [
          {
            "zh": "健保審查與病人安全仰賴數百條規則。我設計一套工具，讓不會寫程式的人也能快速建立。",
            "en": "Insurance review and patient safety depend on hundreds of rules. I designed a tool that lets people without coding skills create them quickly."
          }
        ]
      },
      {
        "title": {
          "zh": "限制",
          "en": "Constraints"
        },
        "draft": true,
        "text": [
          {
            "zh": "有哪些法規、健保審查、舊系統或時程限制？",
            "en": "What limits did regulation, insurance review, legacy systems or schedule set?"
          }
        ]
      },
      {
        "title": {
          "zh": "過程與取捨",
          "en": "Process and trade-offs"
        },
        "draft": true,
        "text": [
          {
            "zh": "考慮過哪些方案？淘汰了什麼、為什麼？可放流程圖或狀態表。",
            "en": "Which options did you consider? What did you drop, and why? Add a flow or state table."
          }
        ]
      },
      {
        "title": {
          "zh": "解法",
          "en": "Solution"
        },
        "groups": [
          {
            "title": {
              "zh": "涵蓋各種條件與結果",
              "en": "Cover every condition and result"
            },
            "list": [
              {
                "zh": "條件元件：if、else if 與 else。",
                "en": "Condition components: if, else if and else."
              },
              {
                "zh": "以 and／or 將單一條件組成複合條件。",
                "en": "Compound conditions built from single conditions with and / or."
              },
              {
                "zh": "數學函式，包含四捨五入等進位處理。",
                "en": "Math functions, including rounding."
              },
              {
                "zh": "以變數快速建立或修改相同條件。",
                "en": "Variables for quickly creating or editing identical conditions."
              }
            ],
            "images": [
              {
                "src": "img/rules_flow.gif",
                "caption": {
                  "zh": "建立 if、else if 與 else",
                  "en": "Building if, else if and else"
                }
              },
              {
                "src": "img/rules_andor.gif",
                "caption": {
                  "zh": "and／or 複合條件",
                  "en": "Compound conditions with and / or"
                }
              },
              {
                "src": "img/rules_math.png",
                "caption": {
                  "zh": "數學函式",
                  "en": "Math functions"
                }
              },
              {
                "src": "img/rules_vars.png",
                "caption": {
                  "zh": "變數",
                  "en": "Variables"
                }
              }
            ]
          }
        ]
      },
      {
        "title": {
          "zh": "成果",
          "en": "Results"
        },
        "stats": [
          {
            "number": "16,000+",
            "label": {
              "zh": "條已建立的規則",
              "en": "rules created"
            }
          },
          {
            "number": {
              "zh": "6.5 分鐘",
              "en": "6.5 min"
            },
            "label": {
              "zh": "建立一條新規則",
              "en": "to create a new rule"
            }
          }
        ]
      },
      {
        "title": {
          "zh": "回顧",
          "en": "Reflection"
        },
        "draft": true,
        "text": [
          {
            "zh": "如果重做，會改什麼？學到什麼？",
            "en": "What would you change next time? What did you learn?"
          }
        ]
      }
    ]
  },
  {
    "id": "manager",
    "name": "Manager App",
    "headline": {
      "zh": "用手機管理互動顯示器",
      "en": "Managing interactive displays from a phone"
    },
    "tag": {
      "zh": "行動應用",
      "en": "Mobile app"
    },
    "color": "#6d3df5",
    "cover": "img/cover_manager.jpg",
    "meta": [
      {
        "label": {
          "zh": "專案類型",
          "en": "Project type"
        },
        "value": {
          "zh": "行動應用",
          "en": "Mobile app"
        }
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "摘要",
          "en": "Summary"
        },
        "text": [
          {
            "zh": "用手機遠端管理互動顯示器的 App。",
            "en": "A mobile app for managing interactive displays remotely."
          }
        ]
      },
      {
        "title": {
          "zh": "背景與角色",
          "en": "Context and role"
        },
        "text": [
          {
            "zh": "遠端管理互動式觸控顯示器（IFP）的行動 App，可控制內容、設定與顯示功能。",
            "en": "A mobile app that manages interactive flat panels (IFPs) remotely, controlling content, settings and display functions."
          }
        ]
      },
      {
        "title": {
          "zh": "問題",
          "en": "Problem"
        },
        "draft": true,
        "text": [
          {
            "zh": "使用者卡在哪裡？附上訪談發現或舊畫面。",
            "en": "Where did users get stuck? Add interview findings or old screens."
          }
        ]
      },
      {
        "title": {
          "zh": "解法",
          "en": "Solution"
        },
        "text": [
          {
            "zh": "介面適應不同手機尺寸，以任務導向設計簡化操作流程。",
            "en": "The interface adapts to different phone sizes and follows a task-oriented design to streamline workflows."
          }
        ]
      },
      {
        "title": {
          "zh": "成果",
          "en": "Results"
        },
        "draft": true,
        "text": [
          {
            "zh": "數字怎麼量的？使用者回饋了什麼？",
            "en": "How were the results measured? What did users say?"
          }
        ]
      }
    ]
  },
  {
    "id": "mesh",
    "name": "Mesh",
    "headline": {
      "zh": "一個後台管理所有辦公設備",
      "en": "One console for office devices"
    },
    "tag": {
      "zh": "企業 SaaS",
      "en": "Enterprise SaaS"
    },
    "color": "#0077c8",
    "cover": "",
    "sections": [
      {
        "title": {
          "zh": "專案概述",
          "en": "Overview"
        },
        "text": [
          {
            "zh": "管理辦公室設備的管理後台。",
            "en": "An admin console for managing office devices."
          },
          {
            "zh": "完整案例整理中。",
            "en": "The full case study is coming soon."
          }
        ]
      }
    ]
  },
  {
    "id": "aecoplus",
    "name": "Aecoplus",
    "headline": "Aecoplus",
    "tag": {
      "zh": "案例整理中",
      "en": "Case study coming soon"
    },
    "color": "#e0a100",
    "cover": "",
    "sections": [
      {
        "title": {
          "zh": "專案概述",
          "en": "Overview"
        },
        "text": [
          {
            "zh": "案例整理中。",
            "en": "Case study coming soon."
          }
        ]
      }
    ]
  },
  {
    "id": "platform",
    "name": "Company Platform",
    "headline": {
      "zh": "電子標籤管理與推播",
      "en": "Managing and updating electronic tags"
    },
    "tag": {
      "zh": "IoT 管理後台",
      "en": "IoT back office"
    },
    "color": "#333333",
    "cover": "",
    "sections": [
      {
        "title": {
          "zh": "專案概述",
          "en": "Overview"
        },
        "text": [
          {
            "zh": "管理電子標籤裝置並推播內容的管理後台。",
            "en": "A back office for managing electronic tag devices and pushing content to them."
          },
          {
            "zh": "完整案例整理中。",
            "en": "The full case study is coming soon."
          }
        ]
      }
    ]
  }
];
