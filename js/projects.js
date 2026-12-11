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
          },
          {
            "number": "152",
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
            "zh": "AI 驅動的醫療平台。我參與將門診系統從設計推進到醫護人員日常使用。",
            "en": "An AI-driven healthcare platform. I helped take the outpatient system from design into daily use by medical staff."
          },
          {
            "zh": "54 項功能中我負責 18 項，包含個人化設定等全平台優化，以及最複雜的兩個模組：處方與化療。",
            "en": "I own 18 of 54 functions, including platform-wide improvements such as personal preferences and two of the most complex modules, Prescription and Chemotherapy."
          },
          {
            "zh": "除了門診系統，平台也包含稽核規則、表單建置與除錯等資訊人員工具。",
            "en": "Beyond the outpatient system, the platform includes IT tools for audit rules, form building and debugging."
          }
        ],
        "images": [
          {
            "src": "img/pf_map.jpg",
            "caption": {
              "zh": "功能地圖：深色為我負責的功能",
              "en": "Functional map: the features I own are highlighted"
            }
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
        ],
        "groups": [
          {
            "title": {
              "zh": "設計原則",
              "en": "Design principles"
            },
            "list": [
              {
                "zh": "好用、點擊少、操作時間短：自動帶入、記憶使用習慣、快速鍵。",
                "en": "Usable, with minimal clicks and time: auto-fill, remembered habits and hotkeys."
              },
              {
                "zh": "操作與視覺一致：定期對齊並維護設計系統。",
                "en": "Consistent behavior and visuals, kept aligned through regular syncs and the design system."
              },
              {
                "zh": "跨科別、跨院適用：透過競品分析了解差異，以模組化降低客製需求。",
                "en": "Works across specialties and hospitals: competitor analysis and modular features reduce customization."
              },
              {
                "zh": "防錯、避免提醒疲勞：依嚴重程度決定阻擋或提示，並給出清楚解法。",
                "en": "Prevent errors without alert fatigue: block or warn by severity, and explain how to fix."
              }
            ]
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
          },
          {
            "title": {
              "zh": "使用者研究",
              "en": "User research"
            },
            "list": [
              {
                "zh": "訪談醫師、護理師、資訊人員、調劑師與藥師，了解專業知識與痛點。",
                "en": "Interviewed physicians, nurses, IT staff, dispensers and pharmacists to learn their domain and pain points."
              },
              {
                "zh": "實地跟診，觀察醫師與護理師的看診流程。",
                "en": "Shadowed consultations to observe how doctors and nurses work."
              },
              {
                "zh": "以卡片分類整理上方導覽列的功能並重新命名，讓使用者更容易找到。",
                "en": "Used card sorting to regroup and rename top navigation functions so they are easier to find."
              }
            ],
            "images": [
              {
                "src": "img/pf_cards.jpg",
                "caption": {
                  "zh": "導覽列功能的卡片分類",
                  "en": "Card sorting for the top navigation"
                }
              }
            ]
          },
          {
            "title": {
              "zh": "設計工作坊",
              "en": "Design workshops"
            },
            "text": [
              {
                "zh": "協助舉辦醫師、護理師與資訊人員的探索與發想工作坊，確認完整使用者旅程、功能優化的優先順序、需要個人化的功能，以及四大模組的版面配置。",
                "en": "Helped run discovery and ideation workshops with physicians, nurses and IT staff to map the full user journey, set optimization priorities, confirm what needs personalization and arrange the four main modules."
              }
            ]
          },
          {
            "title": {
              "zh": "對比不足的排查",
              "en": "Diagnosing low contrast"
            },
            "text": [
              {
                "zh": "先列出可能原因：環境太亮、色彩對比不足、硬體老舊、相容性問題；逐一排除後，確認是對比不足與硬體老舊。",
                "en": "Listed possible causes (bright rooms, weak color contrast, old hardware, adaptability), ruled them out one by one, and confirmed weak contrast and old hardware."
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
              },
              {
                "src": "img/pf_contrast_ba.jpg",
                "caption": {
                  "zh": "對比調整前後",
                  "en": "Contrast before and after"
                }
              }
            ]
          },
          {
            "title": {
              "zh": "個人偏好差異大",
              "en": "Preferences vary widely"
            },
            "list": [
              {
                "zh": "設定項目太多會提高門檻，因此改用自動記憶，使用者不必額外操作。",
                "en": "Too many settings raise the barrier, so the system remembers choices automatically."
              },
              {
                "zh": "依科別個人化顯示常用功能。",
                "en": "Shows frequently used functions, personalized by department."
              }
            ],
            "images": [
              {
                "src": "img/pf_prefs.jpg",
                "caption": {
                  "zh": "記憶前次選項與常用按鈕設定",
                  "en": "Remembered options and favorite buttons"
                }
              }
            ]
          },
          {
            "title": {
              "zh": "實體教育訓練成本高",
              "en": "In-person training is costly"
            },
            "text": [
              {
                "zh": "從了解學習習慣、架設教學網站、撰寫教材到數據分析；導入 Microsoft Clarity 追蹤停留時間、捲動比例與點擊熱區。此專案獲 2021 年 5 月 AICS AEEA Quality Wizard 獎。",
                "en": "From studying learning habits to building a tutorial site, writing lessons and analyzing data, using Microsoft Clarity for dwell time, scroll depth and click heatmaps. The project won the May 2021 AICS AEEA Quality Wizard award."
              }
            ],
            "images": [
              {
                "src": "img/pf_training.jpg",
                "caption": {
                  "zh": "xHIS 教學網站",
                  "en": "The xHIS tutorial website"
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
          },
          {
            "number": "152",
            "label": {
              "zh": "每月活躍使用者",
              "en": "monthly active users"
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
    "id": "chemo",
    "name": "xHIS Chemotherapy",
    "headline": {
      "zh": "醫院系統裡更安全的化療開立",
      "en": "Safer chemotherapy prescribing in the HIS"
    },
    "tag": {
      "zh": "醫療 SaaS",
      "en": "Healthcare SaaS"
    },
    "color": "#3b46f1",
    "cover": "img/pf_chemo_cover.jpg",
    "stat": {
      "number": "3",
      "label": {
        "zh": "個步驟，快速編輯省下",
        "en": "steps saved on quick edits"
      }
    },
    "meta": [
      {
        "label": {
          "zh": "專案類型",
          "en": "Project type"
        },
        "value": {
          "zh": "SaaS 模組",
          "en": "SaaS module"
        }
      },
      {
        "label": {
          "zh": "產品",
          "en": "Product"
        },
        "value": {
          "zh": "xHIS",
          "en": "xHIS"
        }
      },
      {
        "label": {
          "zh": "使用者",
          "en": "Users"
        },
        "value": {
          "zh": "醫師、護理師、調劑師",
          "en": "Doctors, nurses, dispensers"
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
            "zh": "重新設計醫院系統內的抗癌藥物開立流程，減少操作步驟並預防錯誤。",
            "en": "Redesigned anti-cancer drug prescribing inside the hospital system to cut steps and prevent errors."
          }
        ],
        "stats": [
          {
            "number": "3",
            "label": {
              "zh": "個步驟，快速編輯捷徑省下",
              "en": "steps saved by edit shortcuts"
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
            "zh": "化療是 xHIS 中最複雜的模組之一，涵蓋口服與針劑抗癌藥物、治療計畫、副作用評估與腫瘤治療反應。",
            "en": "Chemotherapy is one of the most complex xHIS modules, covering oral and injectable anti-cancer drugs, treatment plans, side effect assessment and tumor response."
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
            "zh": "訪談護理師、調劑師、放射科與血液腫瘤科醫師，將痛點分組並整理出機會點。",
            "en": "Interviewed nurses, dispensers, radiologists and hematologist-oncologists, then grouped pain points into opportunities."
          }
        ],
        "images": [
          {
            "src": "img/pf_chemo_pains.jpg",
            "caption": {
              "zh": "痛點分組與機會點",
              "en": "Pain point groups and opportunities"
            }
          },
          {
            "src": "img/pf_chemo_journey.jpg",
            "caption": {
              "zh": "從診斷到後續追蹤的使用者旅程",
              "en": "User journey from diagnosis to follow-up"
            }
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
            "zh": "以使用者影響與開發成本矩陣排定優先順序，協助規劃資源與時程。",
            "en": "Prioritized with a user impact and development effort matrix to plan resources and timelines."
          }
        ],
        "images": [
          {
            "src": "img/pf_chemo_matrix.jpg",
            "caption": {
              "zh": "影響力與開發成本矩陣",
              "en": "Impact and effort matrix"
            }
          },
          {
            "src": "img/pf_chemo_flow.jpg",
            "caption": {
              "zh": "針劑抗癌藥物開立流程，含阻擋流程",
              "en": "Injectable prescribing flow, including blocked paths"
            }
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
              "zh": "減少阻礙、加快流程",
              "en": "Less friction, faster work"
            },
            "images": [
              {
                "src": "img/pf_chemo_inline.jpg",
                "caption": {
                  "zh": "「inline error」提示錯誤但不阻擋操作",
                  "en": "Inline errors warn without blocking work"
                }
              },
              {
                "src": "img/pf_chemo_shortcut.jpg",
                "caption": {
                  "zh": "右鍵捷徑快速編輯，省下 3 個步驟",
                  "en": "A shortcut for quick editing saves 3 steps"
                }
              },
              {
                "src": "img/pf_chemo_search.jpg",
                "caption": {
                  "zh": "預設停在常用分頁，搜尋更順",
                  "en": "Common tab focused by default for faster search"
                }
              }
            ]
          },
          {
            "title": {
              "zh": "預防錯誤",
              "en": "Preventing errors"
            },
            "images": [
              {
                "src": "img/pf_chemo_tabs.jpg",
                "caption": {
                  "zh": "分頁提示有內容，避免遺漏",
                  "en": "A dot marks tabs with content so nothing is missed"
                }
              }
            ]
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
          },
          {
            "number": "95%",
            "label": {
              "zh": "使用者滿意度（MSAT）",
              "en": "user satisfaction (MSAT)"
            }
          },
          {
            "number": "653",
            "label": {
              "zh": "位使用者",
              "en": "users"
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
          },
          {
            "zh": "上線獲得正面回饋後，隨業務功能快速擴充，版面結構與操作流程的問題逐漸浮現，因此在開發新功能的同時迭代使用體驗。",
            "en": "After a well-received launch, rapid feature growth exposed layout and flow problems, so we improved the experience while building new features."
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
          },
          {
            "title": {
              "zh": "兩類使用者",
              "en": "Two user groups"
            },
            "list": [
              {
                "zh": "門診與住院醫師：診斷碼數量多又改版（ICD-9 到 ICD-10），需要快速輸入正確代碼。",
                "en": "Inpatient and outpatient physicians: with so many codes and the ICD-9 to ICD-10 revision, they need to enter the right one fast."
              },
              {
                "zh": "疾病分類人員：需逐份審閱病歷，快速確認代碼是否合適、是否需要替換。",
                "en": "Coding specialists: they review every record and need to verify codes and replace unsuitable ones quickly."
              }
            ]
          },
          {
            "title": {
              "zh": "看診旅程中的痛點",
              "en": "Pain points in the consultation journey"
            },
            "images": [
              {
                "src": "img/pf_icd_journey.jpg",
                "caption": {
                  "zh": "醫師看診使用者旅程",
                  "en": "Physician consultation journey"
                }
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
        "groups": [
          {
            "title": {
              "zh": "設計原則",
              "en": "Design principles"
            },
            "list": [
              {
                "zh": "點擊最少：依 F 型瀏覽動線排版，單一頁面完成閱讀病歷與選碼。",
                "en": "Minimal clicks: an F-pattern layout lets doctors read the record and pick codes on one page."
              },
              {
                "zh": "病歷好編輯：放大區塊，清楚區分 SOAP 各段落。",
                "en": "Comfortable record editing: larger blocks with clearly separated SOAP sections."
              },
              {
                "zh": "支援查碼：ICD-9 直接轉 ICD-10，不熟的疾病可用症狀搜尋。",
                "en": "Help with lookup: direct ICD-9 to ICD-10 conversion, and search by symptom for unfamiliar diseases."
              },
              {
                "zh": "提供足夠判斷資訊：顯示推薦百分比與來源。",
                "en": "Enough information to decide: show each recommendation’s percentage and source."
              }
            ]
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
        ],
        "groups": [
          {
            "title": {
              "zh": "易用性測試洞察",
              "en": "Usability test insights"
            },
            "list": [
              {
                "zh": "ICD 描述長且相似代碼差異小：用不同顏色標示部位、側別等差異。",
                "en": "Similar codes have long, near-identical descriptions: color the differences, such as side or extent."
              },
              {
                "zh": "推薦的代碼有時需要選上一層：讓使用者可返回上層選取。",
                "en": "Sometimes the parent code is the right one: let users step up a level."
              },
              {
                "zh": "手術方式需要關鍵字搜尋，不能只依國際標準描述。",
                "en": "Procedures need keyword search, not only the international standard descriptions."
              },
              {
                "zh": "選碼前就呈現 RW（相對權重）變化。",
                "en": "Show the change in relative weight (RW) before a code is added."
              },
              {
                "zh": "加入原 DRG 與目前 DRG 的比較，由使用者決定是否修改。",
                "en": "Compare original and current DRG so users decide whether to change."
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
                "src": "img/icd_doctor.jpg",
                "caption": {
                  "zh": "醫師端推薦代碼畫面",
                  "en": "Doctor view with recommended codes"
                }
              },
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
          },
          {
            "title": {
              "zh": "比對申報金額太花時間",
              "en": "Comparing claim amounts takes too long"
            },
            "images": [
              {
                "src": "img/pf_icd_claim.jpg",
                "caption": {
                  "zh": "多組 DRG 損益比較、最佳化標示與 RW 預覽",
                  "en": "DRG gain and loss comparison, optimized option and RW preview"
                }
              }
            ]
          },
          {
            "title": {
              "zh": "降低選碼錯誤",
              "en": "Reducing coding errors"
            },
            "images": [
              {
                "src": "img/pf_icd_codes.jpg",
                "caption": {
                  "zh": "側別以顏色區分，並可返回上一層代碼",
                  "en": "Side shown in color, with a step back to the parent code"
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
          },
          {
            "number": "95%",
            "label": {
              "zh": "使用者滿意度（MSAT）",
              "en": "user satisfaction (MSAT)"
            }
          },
          {
            "number": "653",
            "label": {
              "zh": "位使用者",
              "en": "users"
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
        ],
        "groups": [
          {
            "title": {
              "zh": "科別推薦",
              "en": "Department recommendation"
            },
            "images": [
              {
                "src": "img/pf_crm_dept.jpg",
                "caption": {
                  "zh": "點選部位與症狀，AI 推薦合適醫師",
                  "en": "Pick a body part and symptoms; AI suggests a doctor"
                }
              }
            ]
          },
          {
            "title": {
              "zh": "看診前問診",
              "en": "Pre-visit questions"
            },
            "list": [
              {
                "zh": "先分流初診與複診。",
                "en": "Separate first-time and returning patients."
              },
              {
                "zh": "以選項取代開放式問題，找出主要問題。",
                "en": "Replace open questions with choices to find the main issue."
              },
              {
                "zh": "補充病史加快問診。",
                "en": "Collect history to speed up the consultation."
              },
              {
                "zh": "最後保留自由描述，幫助醫師判斷。",
                "en": "End with free text so doctors get the full picture."
              }
            ],
            "images": [
              {
                "src": "img/pf_crm_notes.jpg",
                "caption": {
                  "zh": "乳房外科的看診前問診流程",
                  "en": "Pre-visit flow for breast surgery"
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
        "groups": [
          {
            "title": {
              "zh": "與舊版比較",
              "en": "Compared with the old version"
            },
            "images": [
              {
                "src": "img/pf_rule_ba.jpg",
                "caption": {
                  "zh": "舊版節點圖與新版條件句",
                  "en": "The old node graph and the new if/else sentences"
                }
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
          },
          {
            "title": {
              "zh": "易用與易讀",
              "en": "Ease of use and readability"
            },
            "images": [
              {
                "src": "img/pf_rule_math.jpg",
                "caption": {
                  "zh": "直接輸入 + - * / 運算",
                  "en": "Type + - * / directly"
                }
              },
              {
                "src": "img/pf_rule_lines.jpg",
                "caption": {
                  "zh": "以輔助線與輔助文字幫助閱讀",
                  "en": "Guide lines and helper text aid reading"
                }
              },
              {
                "src": "img/pf_rule_test.jpg",
                "caption": {
                  "zh": "測試路徑標示走過的區域與停止位置",
                  "en": "Test path shows what ran and where it stopped"
                }
              }
            ]
          },
          {
            "title": {
              "zh": "提升效率與防錯",
              "en": "Efficiency and error prevention"
            },
            "images": [
              {
                "src": "img/pf_rule_var.jpg",
                "caption": {
                  "zh": "直接建立變數，刪除前標示影響範圍",
                  "en": "Create variables in place; see the affected area before deleting"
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
          },
          {
            "number": "+43%",
            "label": {
              "zh": "任務完成率",
              "en": "completion rate"
            }
          },
          {
            "number": "−1:32",
            "label": {
              "zh": "操作時間（分:秒）",
              "en": "operating time (min:sec)"
            }
          }
        ],
        "groups": [
          {
            "title": {
              "zh": "使用者回饋",
              "en": "What users said"
            },
            "list": [
              {
                "zh": "「熟悉之後應該很方便。」",
                "en": "“Once you are familiar with it, it should be quite convenient.”"
              },
              {
                "zh": "「這個版本蠻好用的。」",
                "en": "“This version is quite easy to use.”"
              },
              {
                "zh": "「一般使用者的體驗更好。」",
                "en": "“A better experience for general users.”"
              }
            ]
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
          "zh": "網頁與行動應用",
          "en": "Web and mobile app"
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
            "zh": "用手機遠端管理互動顯示器的 App。",
            "en": "A mobile app for managing interactive displays remotely."
          },
          {
            "zh": "自動化觸發讓更新作業從 30 分鐘縮短為幾分鐘。",
            "en": "Automated triggers cut update tasks from 30 minutes to a few minutes."
          }
        ],
        "stats": [
          {
            "number": {
              "zh": "30 分鐘",
              "en": "30 min"
            },
            "label": {
              "zh": "原本的更新作業時間，現在只需幾分鐘",
              "en": "per update before; now a few minutes"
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
            "zh": "遠端管理互動式觸控顯示器（IFP）的行動 App，可控制內容、設定與顯示功能。",
            "en": "A mobile app that manages interactive flat panels (IFPs) remotely, controlling content, settings and display functions."
          },
          {
            "zh": "ViewSonic Manager 是為教育環境設計的雲端管理平台，讓資訊團隊遠端控制與管理互動顯示器。目標使用者為學校資訊管理員、區域資訊主管與教師。",
            "en": "ViewSonic Manager is a cloud platform for education that lets IT teams control and manage interactive flat panels remotely. Users are school IT administrators, regional IT managers and teachers."
          }
        ],
        "list": [
          {
            "zh": "研究：透過訪談與觀察，把痛點轉化為需求與機會；主持共創工作坊促進跨部門對齊。",
            "en": "Research: turned pain points into needs and opportunities through interviews and observation, and facilitated co-creation workshops to align teams."
          },
          {
            "zh": "設計：行動版、任務清單（Job Playlist）自動化功能與廣播流程。",
            "en": "Design: the mobile version, the Job Playlist automation and the broadcast flow."
          }
        ]
      },
      {
        "title": {
          "zh": "問題",
          "en": "Problem"
        },
        "list": [
          {
            "zh": "缺乏任務導向的流程，效率低。",
            "en": "No task-oriented workflows, so work is slow."
          },
          {
            "zh": "無法立即向所有教室發送緊急通知。",
            "en": "No way to send emergency notices to every classroom at once."
          },
          {
            "zh": "資訊人力有限，需要更多自動化來減少人為錯誤。",
            "en": "Small IT teams need automation to cut manual errors."
          }
        ]
      },
      {
        "title": {
          "zh": "過程與取捨",
          "en": "Process and trade-offs"
        },
        "list": [
          {
            "zh": "分析常用功能的使用流程。",
            "en": "Analyzed the user flow of each frequently used feature."
          },
          {
            "zh": "擷取 Power BI 數據了解功能使用狀況。",
            "en": "Pulled Power BI data to see how features were used."
          },
          {
            "zh": "依使用頻率與操作步驟，找出最需要優化的功能。",
            "en": "Ranked features by usage and number of steps to find what to improve first."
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
        ],
        "groups": [
          {
            "title": {
              "zh": "流程效率低",
              "en": "Inefficient workflows"
            },
            "text": [
              {
                "zh": "簡化廣播步驟、加入預覽、避免流程中斷，並讓設定一目了然。",
                "en": "Streamlined broadcasting, added a preview, removed interruptions and made settings visible."
              }
            ],
            "images": [
              {
                "src": "img/pf_mgr_broadcast.jpg",
                "caption": {
                  "zh": "廣播功能改版前後",
                  "en": "Broadcast before and after"
                }
              }
            ]
          },
          {
            "title": {
              "zh": "缺少情境化設計",
              "en": "Design ignored the context of use"
            },
            "list": [
              {
                "zh": "手機情境：一個畫面看完所有狀態，掃描找裝置、查看今日排程、一鍵關機。",
                "en": "On mobile: all statuses on one screen, device scanning, today’s schedule and one-tap power off."
              },
              {
                "zh": "排除問題情境：清楚辨識裝置狀態，直接提供重啟與更新等動作。",
                "en": "When troubleshooting: clear device status with restart and update actions in place."
              }
            ],
            "images": [
              {
                "src": "img/pf_mgr_home.jpg",
                "caption": {
                  "zh": "手機首頁改版前後",
                  "en": "Mobile home before and after"
                }
              },
              {
                "src": "img/pf_mgr_device.jpg",
                "caption": {
                  "zh": "改版後的裝置資訊頁",
                  "en": "Redesigned device page"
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
            "number": {
              "zh": "30 分鐘",
              "en": "30 min"
            },
            "label": {
              "zh": "原本的更新作業時間，現在只需幾分鐘",
              "en": "per update before; now a few minutes"
            }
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
    "cover": "img/mesh_cover.jpg",
    "stat": {
      "number": "3",
      "label": {
        "zh": "步完成情境或排程設定",
        "en": "steps to set up a scenario or schedule"
      }
    },
    "meta": [
      {
        "label": {
          "zh": "專案類型",
          "en": "Project type"
        },
        "value": {
          "zh": "企業 SaaS",
          "en": "Enterprise SaaS"
        }
      },
      {
        "label": {
          "zh": "期間",
          "en": "Timeline"
        },
        "value": {
          "zh": "2026 年至今",
          "en": "2026 onward"
        }
      },
      {
        "label": {
          "zh": "產品",
          "en": "Product"
        },
        "value": {
          "zh": "辦公室設備管理後台",
          "en": "Office device console"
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
            "zh": "把辦公室裡的空調、照明、窗簾、電控玻璃、門鎖與攝影機，整合到同一個管理後台。",
            "en": "One admin console for the air conditioning, lights, curtains, smart glass, door locks and cameras in an office."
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
            "zh": "Mesh 讓管理者依樓宇、樓層與空間管理裝置。範圍包含儀表板、空間與裝置、遠端控制、情境、時間排程、設定檔、審計日誌與角色權限。",
            "en": "Mesh lets administrators manage devices by building, floor and room. It covers the dashboard, spaces and devices, remote control, scenarios, schedules, profiles, audit logs and role permissions."
          },
          {
            "zh": "我負責後台的流程、介面與規格定義。",
            "en": "I design the console’s flows, interface and specifications."
          }
        ]
      },
      {
        "title": {
          "zh": "問題",
          "en": "Design challenge"
        },
        "list": [
          {
            "zh": "裝置種類多，每種可控制的項目與狀態都不同。",
            "en": "Many device types, each with its own controls and states."
          },
          {
            "zh": "裝置分散在多棟樓宇與樓層，管理者需要快速找到異常。",
            "en": "Devices are spread across buildings and floors, and administrators need to spot problems fast."
          },
          {
            "zh": "重複的開關與調整需要能自動化。",
            "en": "Repeated switching and adjusting needs to be automated."
          }
        ]
      },
      {
        "title": {
          "zh": "限制",
          "en": "Constraints"
        },
        "list": [
          {
            "zh": "告警以超過時間閾值的離線為準，使用者調整閾值，不逐一對裝置設定。",
            "en": "Alerts fire when something stays offline past a time threshold. Users adjust the threshold, not settings per device."
          },
          {
            "zh": "本階段欄寬與欄位順序固定，部分空間功能列為「此階段不做」。",
            "en": "Column width and order are fixed in this phase, and some space features are explicitly deferred."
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
              "zh": "元件重整",
              "en": "Rebuilding the control cards"
            },
            "text": [
              {
                "zh": "逐一盤點各類裝置的舊版控制卡片，統一版型、顏色與狀態，讓新的裝置類型可以沿用。",
                "en": "Audited the old control card for every device type, then unified layout, color and states so new types can reuse them."
              }
            ],
            "images": [
              {
                "src": "img/mesh_cards.jpg",
                "caption": {
                  "zh": "控制卡片新舊對照：左為舊版，右為新版",
                  "en": "Control cards, old on the left and new on the right"
                }
              }
            ]
          },
          {
            "title": {
              "zh": "規格定義",
              "en": "Writing the rules"
            },
            "list": [
              {
                "zh": "管理名稱留空時自動帶入顯示名稱，之後修改顯示名稱不再連動。",
                "en": "An empty management name copies the display name once; later edits do not sync."
              },
              {
                "zh": "名稱欄位離開輸入框時檢查是否與其他裝置重複。",
                "en": "Names are checked for duplicates when the field loses focus."
              },
              {
                "zh": "欄位顯示設定會記住，同一瀏覽器再次進入時保留。",
                "en": "Column visibility is remembered in the same browser."
              },
              {
                "zh": "新增的排程預設停用，停用時仍可立即執行。",
                "en": "New schedules start inactive and can still be run on demand."
              },
              {
                "zh": "入住與退房只顯示對應的情境，並與情境的空間綁定連動。",
                "en": "Check-in and check-out list only matching scenarios, tied to the rooms each scenario is bound to."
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
              "zh": "先看到需要處理的事",
              "en": "What needs attention comes first"
            },
            "text": [
              {
                "zh": "儀表板只放上線比例、逾時離線的閘道與裝置，以及最近 5 筆失敗紀錄。",
                "en": "The dashboard shows the online ratio, gateways and devices offline too long, and the five latest failed actions."
              }
            ],
            "images": [
              {
                "src": "img/mesh_dash.jpg",
                "caption": {
                  "zh": "儀表板",
                  "en": "Dashboard"
                }
              }
            ]
          },
          {
            "title": {
              "zh": "空間與裝置",
              "en": "Spaces and devices"
            },
            "images": [
              {
                "src": "img/mesh_spaces.jpg",
                "caption": {
                  "zh": "空間列表：以樓宇分層，直接顯示使用狀態",
                  "en": "Rooms grouped by building, with occupancy status"
                }
              }
            ]
          },
          {
            "title": {
              "zh": "遠端控制",
              "en": "Remote control"
            },
            "images": [
              {
                "src": "img/mesh_remote.jpg",
                "caption": {
                  "zh": "單一空間的控制畫面，同類裝置以群組呈現",
                  "en": "Controls for one room, with similar devices grouped"
                }
              }
            ]
          },
          {
            "title": {
              "zh": "情境與排程",
              "en": "Scenarios and schedules"
            },
            "text": [
              {
                "zh": "情境分三步：命名、觸發條件、動作。排程分三步：基本設定、選擇裝置、動作設定，系統依設定檔自動分組。",
                "en": "A scenario takes three steps: name, trigger, actions. A schedule takes three: basics, devices, actions, with devices grouped by profile automatically."
              }
            ],
            "images": [
              {
                "src": "img/mesh_scenario.jpg",
                "caption": {
                  "zh": "新增情境",
                  "en": "Creating a scenario"
                }
              },
              {
                "src": "img/mesh_calendar.jpg",
                "caption": {
                  "zh": "排程日曆",
                  "en": "Schedule calendar"
                }
              }
            ]
          },
          {
            "title": {
              "zh": "角色權限",
              "en": "Roles and permissions"
            },
            "text": [
              {
                "zh": "分兩步設定：功能權限與空間權限。",
                "en": "Set in two steps: function access, then space access."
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
        "draft": true,
        "text": [
          {
            "zh": "上線後的使用數據與回饋。",
            "en": "Usage data and feedback after launch."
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
