export type IWCupContentNode = string | { tag: string; children: IWCupContentNode[]; id?: string; className?: string; href?: string; src?: string; alt?: string };
export const iwcupPages: Record<string, { title: string; nodes: IWCupContentNode[] }> = {
  "about": {
    "title": "About the Invention World Cup",
    "nodes": [
      "\n",
      {
        "tag": "div",
        "children": [
          {
            "tag": "div",
            "children": [
              "\n",
              {
                "tag": "div",
                "children": [
                  "About"
                ],
                "className": "kicker"
              },
              "\n",
              {
                "tag": "h1",
                "children": [
                  "About the Invention World Cup"
                ]
              },
              "\n",
              {
                "tag": "p",
                "children": [
                  "A global science and invention competition for young people aged 10–25, from a first idea to a Grand Final in Cambridge."
                ]
              },
              "\n"
            ],
            "className": "wrap"
          }
        ],
        "className": "page-head"
      },
      "\n",
      {
        "tag": "div",
        "children": [
          "\n",
          {
            "tag": "section",
            "children": [
              "\n",
              {
                "tag": "div",
                "children": [
                  "Our approach"
                ],
                "className": "kicker"
              },
              "\n",
              {
                "tag": "h2",
                "children": [
                  "What makes this competition different"
                ],
                "className": "sec-title"
              },
              "\n",
              {
                "tag": "div",
                "children": [
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          "1"
                        ],
                        "className": "pillar-n"
                      },
                      {
                        "tag": "h3",
                        "children": [
                          "Process, not a single pitch"
                        ]
                      },
                      {
                        "tag": "p",
                        "children": [
                          "We follow each project through three stages, from idea to design to results. Judges see how your work develops, not just a ten-minute performance."
                        ]
                      }
                    ],
                    "className": "pillar"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          "2"
                        ],
                        "className": "pillar-n"
                      },
                      {
                        "tag": "h3",
                        "children": [
                          "Research training, not a start-up contest"
                        ]
                      },
                      {
                        "tag": "p",
                        "children": [
                          "Hypothesis, method, data and validation are at the core. The competition builds scientific thinking and hands-on engineering skills."
                        ]
                      }
                    ],
                    "className": "pillar"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          "3"
                        ],
                        "className": "pillar-n"
                      },
                      {
                        "tag": "h3",
                        "children": [
                          "A world stage and a peer network"
                        ]
                      },
                      {
                        "tag": "p",
                        "children": [
                          "The Grand Final brings together finalists from every region to meet international judges and fellow young researchers."
                        ]
                      }
                    ],
                    "className": "pillar"
                  },
                  "\n"
                ],
                "className": "pillars"
              },
              "\n",
              {
                "tag": "p",
                "children": [
                  "Our goal for the first edition: build a competition known for fair, high-quality judging. Quality comes before scale."
                ],
                "className": "note"
              },
              "\n"
            ],
            "id": "approach"
          },
          "\n",
          {
            "tag": "section",
            "children": [
              "\n",
              {
                "tag": "div",
                "children": [
                  "FOUNDING ORGANISATIONS"
                ],
                "className": "eyebrow"
              },
              "\n",
              {
                "tag": "h2",
                "children": [
                  "Founded by organisations across regions"
                ]
              },
              "\n",
              {
                "tag": "p",
                "children": [
                  "The competition is founded by organisations in the United Kingdom and Hong Kong, together with a global student alliance."
                ],
                "className": "sec-sub"
              },
              "\n",
              {
                "tag": "div",
                "children": [
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          "UNITED KINGDOM"
                        ],
                        "className": "region"
                      },
                      {
                        "tag": "h3",
                        "children": [
                          "JatHub"
                        ]
                      },
                      {
                        "tag": "p",
                        "children": [
                          "A UK Community Interest Company — “The Power of Youth, United.” JatHub runs youth innovation events across the UK and is expanding into BioTech & Health Innovation."
                        ]
                      }
                    ],
                    "className": "org"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          "GLOBAL"
                        ],
                        "className": "region"
                      },
                      {
                        "tag": "h3",
                        "children": [
                          "Global YLA"
                        ]
                      },
                      {
                        "tag": "p",
                        "children": [
                          "A global student alliance connecting young leaders and school communities around the world."
                        ]
                      }
                    ],
                    "className": "org"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          "HONG KONG"
                        ],
                        "className": "region"
                      },
                      {
                        "tag": "h3",
                        "children": [
                          "Hong Kong Innovative STEAM Research Association"
                        ]
                      },
                      {
                        "tag": "p",
                        "children": [
                          "香港創新科技教育研究聯會"
                        ],
                        "className": "org-zh"
                      }
                    ],
                    "className": "org"
                  },
                  "\n"
                ],
                "className": "orgs"
              },
              "\n"
            ],
            "id": "founders"
          },
          "\n",
          {
            "tag": "p",
            "children": [
              " ",
              {
                "tag": "a",
                "children": [
                  "How it works"
                ],
                "className": "btn outline",
                "href": "/iwcup/competition"
              }
            ],
            "className": "cta-row page-cta"
          },
          "\n"
        ],
        "className": "wrap"
      },
      "\n"
    ]
  },
  "competition": {
    "title": "How the competition works",
    "nodes": [
      "\n",
      {
        "tag": "div",
        "children": [
          {
            "tag": "div",
            "children": [
              "\n",
              {
                "tag": "div",
                "children": [
                  "Competition"
                ],
                "className": "kicker"
              },
              "\n",
              {
                "tag": "h1",
                "children": [
                  "How the competition works"
                ]
              },
              "\n",
              {
                "tag": "p",
                "children": [
                  "Who can enter, the age tiers and project fields, the stages from Proposal to Grand Final, the fees, how entries are judged, and the key dates."
                ]
              },
              "\n"
            ],
            "className": "wrap"
          }
        ],
        "className": "page-head"
      },
      "\n",
      {
        "tag": "nav",
        "children": [
          {
            "tag": "a",
            "children": [
              "At a glance"
            ],
            "href": "/iwcup/competition#glance"
          },
          {
            "tag": "a",
            "children": [
              "Who can enter"
            ],
            "href": "/iwcup/competition#eligibility"
          },
          {
            "tag": "a",
            "children": [
              "Format"
            ],
            "href": "/iwcup/competition#format"
          },
          {
            "tag": "a",
            "children": [
              "Regional rounds"
            ],
            "href": "/iwcup/competition#regional-rounds"
          },
          {
            "tag": "a",
            "children": [
              "Fields"
            ],
            "href": "/iwcup/competition#categories"
          },
          {
            "tag": "a",
            "children": [
              "Judging"
            ],
            "href": "/iwcup/competition#judging"
          },
          {
            "tag": "a",
            "children": [
              "Timeline"
            ],
            "href": "/iwcup/competition#timeline"
          }
        ],
        "className": "subnav wrap"
      },
      "\n",
      {
        "tag": "div",
        "children": [
          "\n",
          {
            "tag": "section",
            "children": [
              "\n",
              {
                "tag": "div",
                "children": [
                  "At a glance"
                ],
                "className": "kicker"
              },
              "\n",
              {
                "tag": "h2",
                "children": [
                  "The 2027 Competition"
                ],
                "id": "glance-title",
                "className": "sec-title"
              },
              "\n",
              {
                "tag": "div",
                "children": [
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          "2027"
                        ],
                        "className": "glance-n"
                      },
                      {
                        "tag": "div",
                        "children": [
                          "First edition"
                        ],
                        "className": "glance-l"
                      }
                    ],
                    "className": "glance-item"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          "10–25"
                        ],
                        "className": "glance-n"
                      },
                      {
                        "tag": "div",
                        "children": [
                          "Age range"
                        ],
                        "className": "glance-l"
                      }
                    ],
                    "className": "glance-item"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          "3"
                        ],
                        "className": "glance-n"
                      },
                      {
                        "tag": "div",
                        "children": [
                          "Age tiers"
                        ],
                        "className": "glance-l"
                      }
                    ],
                    "className": "glance-item"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          "3"
                        ],
                        "className": "glance-n"
                      },
                      {
                        "tag": "div",
                        "children": [
                          "Regional hubs"
                        ],
                        "className": "glance-l"
                      }
                    ],
                    "className": "glance-item"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          "5"
                        ],
                        "className": "glance-n"
                      },
                      {
                        "tag": "div",
                        "children": [
                          "Project fields"
                        ],
                        "className": "glance-l"
                      }
                    ],
                    "className": "glance-item"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          "£5,000"
                        ],
                        "className": "glance-n"
                      },
                      {
                        "tag": "div",
                        "children": [
                          "Grand Prize"
                        ],
                        "className": "glance-l"
                      }
                    ],
                    "className": "glance-item"
                  },
                  "\n"
                ],
                "className": "glance"
              },
              "\n",
              {
                "tag": "div",
                "children": [
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "b",
                        "children": [
                          "Who"
                        ]
                      },
                      " Ages 10–25, individuals or teams of up to 5"
                    ]
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "b",
                        "children": [
                          "Language"
                        ]
                      },
                      " English (presentations and judging)"
                    ]
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "b",
                        "children": [
                          "Grand Final"
                        ]
                      },
                      " Cambridge, Tuesday 24 August 2027 (one day)"
                    ]
                  },
                  "\n"
                ],
                "className": "glance-bar"
              },
              "\n"
            ],
            "id": "glance"
          },
          "\n",
          {
            "tag": "section",
            "children": [
              "\n",
              {
                "tag": "div",
                "children": [
                  "Who can enter"
                ],
                "className": "kicker"
              },
              "\n",
              {
                "tag": "h2",
                "children": [
                  "Eligibility and age tiers"
                ],
                "className": "sec-title"
              },
              "\n",
              {
                "tag": "img",
                "children": [],
                "className": "wide-photo",
                "src": "/__l5e/assets-v1/2921dfb9-4e3c-45f1-922b-caec7610fee5/iwcup-eligibility-young-scientist-lab.webp",
                "alt": "A young student in a lab coat and gloves runs a chemistry experiment with a teacher"
              },
              "\n",
              {
                "tag": "div",
                "children": [
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      "\n",
                      {
                        "tag": "h3",
                        "children": [
                          "Age tiers and fields"
                        ]
                      },
                      "\n",
                      {
                        "tag": "ul",
                        "children": [
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "b",
                                "children": [
                                  "T1"
                                ]
                              },
                              " · ages 10–14 · one field: Science & Technology"
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "b",
                                "children": [
                                  "T2"
                                ]
                              },
                              " · ages 15–18 · four fields"
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "b",
                                "children": [
                                  "T3"
                                ]
                              },
                              " · ages 19–25 · four fields"
                            ]
                          },
                          "\n"
                        ],
                        "className": "ticks"
                      },
                      "\n",
                      {
                        "tag": "p",
                        "children": [
                          "Ages are taken on ",
                          {
                            "tag": "b",
                            "children": [
                              "1 August 2027"
                            ]
                          },
                          ". A team competes in the tier of its oldest member."
                        ],
                        "className": "panel-note"
                      },
                      "\n"
                    ],
                    "className": "panel"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      "\n",
                      {
                        "tag": "h3",
                        "children": [
                          "How to enter"
                        ]
                      },
                      "\n",
                      {
                        "tag": "ul",
                        "children": [
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              "As an individual"
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              "As a team of up to 5; fees are charged per person"
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              "Every team needs a teacher or parent as its contact adult. Individual entrants aged 18 or over can be their own contact."
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              "Presentations and judging are in English"
                            ]
                          },
                          "\n"
                        ],
                        "className": "ticks"
                      },
                      "\n"
                    ],
                    "className": "panel"
                  },
                  "\n"
                ],
                "className": "two-col"
              },
              "\n"
            ],
            "id": "eligibility"
          },
          "\n",
          {
            "tag": "section",
            "children": [
              "\n",
              {
                "tag": "div",
                "children": [
                  "Competition format"
                ],
                "className": "kicker"
              },
              "\n",
              {
                "tag": "h2",
                "children": [
                  "From Proposal to Grand Final"
                ],
                "className": "sec-title"
              },
              "\n",
              {
                "tag": "ol",
                "children": [
                  "\n",
                  {
                    "tag": "li",
                    "children": [
                      "\n",
                      {
                        "tag": "img",
                        "children": [],
                        "className": "stage-photo",
                        "src": "/__l5e/assets-v1/6580bd36-520c-4b19-a8bb-09a3100780a8/iwcup-stage-1-prototype-breadboard.webp",
                        "alt": "A prototype circuit being built on a breadboard with an Arduino board"
                      },
                      "\n",
                      {
                        "tag": "div",
                        "children": [
                          "1"
                        ],
                        "className": "stage-n"
                      },
                      {
                        "tag": "div",
                        "children": [
                          "By 28 February 2027"
                        ],
                        "className": "stage-when"
                      },
                      "\n",
                      {
                        "tag": "h3",
                        "children": [
                          "Register and submit your Proposal"
                        ]
                      },
                      "\n",
                      {
                        "tag": "p",
                        "children": [
                          "Register, pay and submit your Proposal by 28 February 2027: project introduction, method, hypothesis, solution and a safety review."
                        ]
                      },
                      "\n"
                    ],
                    "className": "stage"
                  },
                  "\n",
                  {
                    "tag": "li",
                    "children": [
                      "\n",
                      {
                        "tag": "img",
                        "children": [],
                        "className": "stage-photo",
                        "src": "/__l5e/assets-v1/049996c1-236c-4b2b-a957-0c966fb0d2a2/iwcup-stage-2-team-laptop.webp",
                        "alt": "A team of students gathered around a laptop, working on a project together"
                      },
                      "\n",
                      {
                        "tag": "div",
                        "children": [
                          "2"
                        ],
                        "className": "stage-n"
                      },
                      {
                        "tag": "div",
                        "children": [
                          "Rolling, after you apply · Zoom"
                        ],
                        "className": "stage-when"
                      },
                      "\n",
                      {
                        "tag": "h3",
                        "children": [
                          "Zoom interview"
                        ]
                      },
                      "\n",
                      {
                        "tag": "p",
                        "children": [
                          "Interviews are scheduled on a rolling basis as applications arrive: an 8-minute presentation followed by 2 minutes of questions from the judges."
                        ]
                      },
                      "\n"
                    ],
                    "className": "stage"
                  },
                  "\n",
                  {
                    "tag": "li",
                    "children": [
                      "\n",
                      {
                        "tag": "img",
                        "children": [],
                        "className": "stage-photo",
                        "src": "/__l5e/assets-v1/8a2efa4c-d295-4372-8544-b1a4d3a0bf8d/iwcup-stage-3-classroom-presentation.webp",
                        "alt": "Students in a classroom watching a presentation"
                      },
                      "\n",
                      {
                        "tag": "div",
                        "children": [
                          "3"
                        ],
                        "className": "stage-n"
                      },
                      {
                        "tag": "div",
                        "children": [
                          "Interim report by 30 April 2027"
                        ],
                        "className": "stage-when"
                      },
                      "\n",
                      {
                        "tag": "h3",
                        "children": [
                          "Interim report and regional presentation"
                        ]
                      },
                      "\n",
                      {
                        "tag": "p",
                        "children": [
                          "Submit a thesis-style interim report by 30 April 2027: introduction, method, data and conclusion. An optional video link earns bonus points. Then give an 8-minute presentation in person at your regional venue (see the regional rounds below). If you cannot attend, you may request a Zoom exemption, with reasons."
                        ]
                      },
                      "\n",
                      {
                        "tag": "p",
                        "children": [
                          {
                            "tag": "a",
                            "children": [
                              "See the regional rounds"
                            ],
                            "href": "/iwcup/competition#regional-rounds"
                          }
                        ],
                        "className": "stage-link"
                      },
                      "\n"
                    ],
                    "className": "stage"
                  },
                  "\n",
                  {
                    "tag": "li",
                    "children": [
                      "\n",
                      {
                        "tag": "img",
                        "children": [],
                        "className": "stage-photo",
                        "src": "/__l5e/assets-v1/90ae3d1d-c290-48e4-8e61-48d79de7ddcc/iwcup-stage-4-cambridge-kings-chapel.webp",
                        "alt": "King's College Chapel in Cambridge seen across a summer meadow"
                      },
                      "\n",
                      {
                        "tag": "div",
                        "children": [
                          "4"
                        ],
                        "className": "stage-n"
                      },
                      {
                        "tag": "div",
                        "children": [
                          "Tuesday 24 August 2027 · Cambridge"
                        ],
                        "className": "stage-when"
                      },
                      "\n",
                      {
                        "tag": "h3",
                        "children": [
                          "Grand Final"
                        ]
                      },
                      "\n",
                      {
                        "tag": "p",
                        "children": [
                          "Finalists submit a final report by 31 July 2027. On the day, each gives a 12-minute presentation with 2 minutes of questions, and shows their project to judges and guests. The day ends with the awards ceremony."
                        ]
                      },
                      "\n",
                      {
                        "tag": "p",
                        "children": [
                          {
                            "tag": "a",
                            "children": [
                              "About the venue"
                            ],
                            "href": "/iwcup/venue"
                          }
                        ],
                        "className": "stage-link"
                      },
                      "\n"
                    ],
                    "className": "stage stage-final"
                  },
                  "\n"
                ],
                "className": "stages"
              },
              "\n",
              {
                "tag": "div",
                "children": [
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "b",
                        "children": [
                          "Registration → regional round"
                        ]
                      },
                      " up to the top 30%"
                    ]
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "b",
                        "children": [
                          "Regional round → Grand Final"
                        ]
                      },
                      " top 50% of each region"
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "Places are capped, not quotas: every entry must also meet a quality standard to advance. An optional paper certificate, posted to you, costs £50."
                    ]
                  },
                  "\n"
                ],
                "className": "advance"
              },
              "\n"
            ],
            "id": "format"
          },
          "\n",
          {
            "tag": "section",
            "children": [
              "\n",
              {
                "tag": "div",
                "children": [
                  "Regional rounds"
                ],
                "className": "kicker"
              },
              "\n",
              {
                "tag": "h2",
                "children": [
                  "Regional rounds (semi-finals)"
                ],
                "id": "rounds-title",
                "className": "sec-title"
              },
              "\n",
              {
                "tag": "p",
                "children": [
                  "The regional round is the semi-final. Entrants give an 8-minute presentation in person at their region's venue."
                ],
                "className": "sec-sub"
              },
              "\n",
              {
                "tag": "ul",
                "children": [
                  "\n",
                  {
                    "tag": "li",
                    "children": [
                      {
                        "tag": "h3",
                        "children": [
                          "Hong Kong"
                        ]
                      },
                      {
                        "tag": "p",
                        "children": [
                          "City University of Hong Kong, Hong Kong (provisional)"
                        ],
                        "className": "round-venue"
                      },
                      {
                        "tag": "p",
                        "children": [
                          "Sunday 9 May 2027 (provisional)"
                        ],
                        "className": "round-date"
                      }
                    ],
                    "className": "round"
                  },
                  "\n",
                  {
                    "tag": "li",
                    "children": [
                      {
                        "tag": "h3",
                        "children": [
                          "United Kingdom"
                        ]
                      },
                      {
                        "tag": "p",
                        "children": [
                          "UK semi-final / regional round"
                        ],
                        "className": "round-tag"
                      },
                      {
                        "tag": "p",
                        "children": [
                          "University of Surrey (TBC), Guildford (provisional)"
                        ],
                        "className": "round-venue"
                      },
                      {
                        "tag": "p",
                        "children": [
                          "Sunday 9 May 2027 (provisional)"
                        ],
                        "className": "round-date"
                      }
                    ],
                    "className": "round"
                  },
                  "\n",
                  {
                    "tag": "li",
                    "children": [
                      {
                        "tag": "h3",
                        "children": [
                          "Japan"
                        ]
                      },
                      {
                        "tag": "p",
                        "children": [
                          "Nihonkaku, Tokyo (provisional)"
                        ],
                        "className": "round-venue"
                      },
                      {
                        "tag": "p",
                        "children": [
                          "Sunday 9 May 2027 (provisional)"
                        ],
                        "className": "round-date"
                      }
                    ],
                    "className": "round"
                  },
                  "\n",
                  {
                    "tag": "li",
                    "children": [
                      {
                        "tag": "h3",
                        "children": [
                          "USA"
                        ]
                      },
                      {
                        "tag": "p",
                        "children": [
                          "Venue to be confirmed"
                        ],
                        "className": "round-venue"
                      },
                      {
                        "tag": "p",
                        "children": [
                          "Date to be confirmed"
                        ],
                        "className": "round-date"
                      }
                    ],
                    "className": "round is-tbc"
                  },
                  "\n",
                  {
                    "tag": "li",
                    "children": [
                      {
                        "tag": "h3",
                        "children": [
                          "Australia"
                        ]
                      },
                      {
                        "tag": "p",
                        "children": [
                          "Venue to be confirmed"
                        ],
                        "className": "round-venue"
                      },
                      {
                        "tag": "p",
                        "children": [
                          "Date to be confirmed"
                        ],
                        "className": "round-date"
                      }
                    ],
                    "className": "round is-tbc"
                  },
                  "\n"
                ],
                "className": "rounds-list"
              },
              "\n",
              {
                "tag": "p",
                "children": [
                  "Venues and dates marked provisional may still change."
                ],
                "className": "rounds-note"
              },
              "\n",
              {
                "tag": "ul",
                "children": [
                  "\n",
                  {
                    "tag": "li",
                    "children": [
                      {
                        "tag": "b",
                        "children": [
                          "Online"
                        ]
                      },
                      " Africa, Middle East and Oceania (proposed)"
                    ]
                  },
                  "\n"
                ],
                "className": "hubs"
              },
              "\n",
              {
                "tag": "a",
                "children": [
                  {
                    "tag": "span",
                    "children": [
                      {
                        "tag": "span",
                        "children": [
                          "Grand Final"
                        ],
                        "className": "venue-card-k"
                      },
                      {
                        "tag": "b",
                        "children": [
                          "Tuesday 24 August 2027"
                        ]
                      },
                      " · McCrum Lecture Theatre, Corpus Christi College, Cambridge · 150 seats"
                    ]
                  },
                  {
                    "tag": "span",
                    "children": [
                      "About the venue →"
                    ],
                    "className": "venue-card-go"
                  }
                ],
                "className": "venue-card",
                "href": "/iwcup/venue"
              },
              "\n"
            ],
            "id": "regional-rounds"
          },
          "\n",
          {
            "tag": "section",
            "children": [
              "\n",
              {
                "tag": "div",
                "children": [
                  "Categories"
                ],
                "className": "kicker"
              },
              "\n",
              {
                "tag": "h2",
                "children": [
                  "Project fields"
                ],
                "className": "sec-title"
              },
              "\n",
              {
                "tag": "p",
                "children": [
                  "Each project enters one field. T1 (ages 10–14) has one broad field; T2 (15–18) and T3 (19–25) choose one of four."
                ],
                "className": "sec-sub"
              },
              "\n",
              {
                "tag": "div",
                "children": [
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "span",
                        "children": [
                          "T1"
                        ],
                        "className": "cat-n"
                      },
                      {
                        "tag": "div",
                        "children": [
                          {
                            "tag": "h3",
                            "children": [
                              "Science & Technology"
                            ]
                          }
                        ]
                      }
                    ],
                    "className": "cat"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "span",
                        "children": [
                          "1"
                        ],
                        "className": "cat-n"
                      },
                      {
                        "tag": "div",
                        "children": [
                          {
                            "tag": "h3",
                            "children": [
                              "Biotech"
                            ]
                          }
                        ]
                      }
                    ],
                    "className": "cat"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "span",
                        "children": [
                          "2"
                        ],
                        "className": "cat-n"
                      },
                      {
                        "tag": "div",
                        "children": [
                          {
                            "tag": "h3",
                            "children": [
                              "AI & Software"
                            ]
                          }
                        ]
                      }
                    ],
                    "className": "cat"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "span",
                        "children": [
                          "3"
                        ],
                        "className": "cat-n"
                      },
                      {
                        "tag": "div",
                        "children": [
                          {
                            "tag": "h3",
                            "children": [
                              "Basic Science"
                            ]
                          }
                        ]
                      }
                    ],
                    "className": "cat"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "span",
                        "children": [
                          "4"
                        ],
                        "className": "cat-n"
                      },
                      {
                        "tag": "div",
                        "children": [
                          {
                            "tag": "h3",
                            "children": [
                              "Engineering"
                            ]
                          }
                        ]
                      }
                    ],
                    "className": "cat"
                  },
                  "\n"
                ],
                "className": "cats"
              },
              "\n",
              {
                "tag": "p",
                "children": [
                  "Biotech, AI & Software, Basic Science and Engineering are open to T2 and T3."
                ],
                "className": "note"
              },
              "\n"
            ],
            "id": "categories"
          },
          "\n",
          {
            "tag": "section",
            "children": [
              "\n",
              {
                "tag": "div",
                "children": [
                  "Judging criteria"
                ],
                "className": "kicker"
              },
              "\n",
              {
                "tag": "h2",
                "children": [
                  "How entries are judged"
                ],
                "className": "sec-title"
              },
              "\n",
              {
                "tag": "p",
                "children": [
                  "The same criteria apply at the Zoom interview, the regional round and the Grand Final, and are published when registration opens."
                ],
                "className": "sec-sub"
              },
              "\n",
              {
                "tag": "div",
                "children": [
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          {
                            "tag": "h3",
                            "children": [
                              "Innovation"
                            ]
                          },
                          {
                            "tag": "span",
                            "children": [
                              "25%"
                            ]
                          }
                        ],
                        "className": "rubric-head"
                      },
                      {
                        "tag": "p",
                        "children": [
                          "Is the idea original? Is it different from existing solutions?"
                        ]
                      }
                    ],
                    "className": "rubric-row"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          {
                            "tag": "h3",
                            "children": [
                              "Technical approach and rigour"
                            ]
                          },
                          {
                            "tag": "span",
                            "children": [
                              "25%"
                            ]
                          }
                        ],
                        "className": "rubric-head"
                      },
                      {
                        "tag": "p",
                        "children": [
                          "Is the hypothesis clear? Is the method sound? Has it been tested?"
                        ]
                      }
                    ],
                    "className": "rubric-row"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          {
                            "tag": "h3",
                            "children": [
                              "Progress and execution"
                            ]
                          },
                          {
                            "tag": "span",
                            "children": [
                              "20%"
                            ]
                          }
                        ],
                        "className": "rubric-head"
                      },
                      {
                        "tag": "p",
                        "children": [
                          "What was actually done between the Zoom interview and the final?"
                        ]
                      }
                    ],
                    "className": "rubric-row"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          {
                            "tag": "h3",
                            "children": [
                              "Impact and application"
                            ]
                          },
                          {
                            "tag": "span",
                            "children": [
                              "15%"
                            ]
                          }
                        ],
                        "className": "rubric-head"
                      },
                      {
                        "tag": "p",
                        "children": [
                          "If it works, what real problem does it solve?"
                        ]
                      }
                    ],
                    "className": "rubric-row"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          {
                            "tag": "h3",
                            "children": [
                              "Presentation and communication"
                            ]
                          },
                          {
                            "tag": "span",
                            "children": [
                              "15%"
                            ]
                          }
                        ],
                        "className": "rubric-head"
                      },
                      {
                        "tag": "p",
                        "children": [
                          "Can you clearly explain how it works, its limits and the next steps?"
                        ]
                      }
                    ],
                    "className": "rubric-row"
                  },
                  "\n"
                ],
                "className": "rubric"
              },
              "\n"
            ],
            "id": "judging"
          },
          "\n",
          {
            "tag": "section",
            "children": [
              "\n",
              {
                "tag": "div",
                "children": [
                  "Timeline"
                ],
                "className": "kicker"
              },
              "\n",
              {
                "tag": "h2",
                "children": [
                  "Key dates, 2026–2027"
                ],
                "className": "sec-title"
              },
              "\n",
              {
                "tag": "ol",
                "children": [
                  "\n",
                  {
                    "tag": "li",
                    "children": [
                      {
                        "tag": "span",
                        "children": [
                          "October 2026"
                        ],
                        "className": "tl-date"
                      },
                      {
                        "tag": "span",
                        "children": [
                          "Registration opens"
                        ]
                      }
                    ]
                  },
                  "\n",
                  {
                    "tag": "li",
                    "children": [
                      {
                        "tag": "span",
                        "children": [
                          "Rolling"
                        ],
                        "className": "tl-date"
                      },
                      {
                        "tag": "span",
                        "children": [
                          "Zoom interviews, scheduled as applications arrive (8 minutes + 2 minutes of questions)"
                        ]
                      }
                    ]
                  },
                  "\n",
                  {
                    "tag": "li",
                    "children": [
                      {
                        "tag": "span",
                        "children": [
                          "28 February 2027"
                        ],
                        "className": "tl-date"
                      },
                      {
                        "tag": "span",
                        "children": [
                          "Registration closes: fee paid and Proposal submitted"
                        ]
                      }
                    ]
                  },
                  "\n",
                  {
                    "tag": "li",
                    "children": [
                      {
                        "tag": "span",
                        "children": [
                          "30 April 2027"
                        ],
                        "className": "tl-date"
                      },
                      {
                        "tag": "span",
                        "children": [
                          "Interim report deadline"
                        ]
                      }
                    ]
                  },
                  "\n",
                  {
                    "tag": "li",
                    "children": [
                      {
                        "tag": "span",
                        "children": [
                          "9 May 2027 (provisional)"
                        ],
                        "className": "tl-date"
                      },
                      {
                        "tag": "span",
                        "children": [
                          "Regional rounds (semi-finals) in Hong Kong, the United Kingdom and Japan; USA and Australia to be confirmed"
                        ]
                      }
                    ]
                  },
                  "\n",
                  {
                    "tag": "li",
                    "children": [
                      {
                        "tag": "span",
                        "children": [
                          "31 July 2027"
                        ],
                        "className": "tl-date"
                      },
                      {
                        "tag": "span",
                        "children": [
                          "Final report deadline for finalists"
                        ]
                      }
                    ]
                  },
                  "\n",
                  {
                    "tag": "li",
                    "children": [
                      {
                        "tag": "span",
                        "children": [
                          "24 August 2027"
                        ],
                        "className": "tl-date"
                      },
                      {
                        "tag": "span",
                        "children": [
                          "Grand Final and awards ceremony, Cambridge"
                        ]
                      }
                    ],
                    "className": "tl-final"
                  },
                  "\n"
                ],
                "className": "tl"
              },
              "\n"
            ],
            "id": "timeline"
          },
          "\n",
          {
            "tag": "p",
            "children": [
              " ",
              {
                "tag": "a",
                "children": [
                  "See the awards"
                ],
                "className": "btn outline",
                "href": "/iwcup/awards"
              }
            ],
            "className": "cta-row page-cta"
          },
          "\n"
        ],
        "className": "wrap"
      },
      "\n"
    ]
  },
  "venue": {
    "title": "The Grand Final venue in Cambridge",
    "nodes": [
      "\n",
      {
        "tag": "div",
        "children": [
          {
            "tag": "div",
            "children": [
              "\n",
              {
                "tag": "div",
                "children": [
                  "Venue"
                ],
                "className": "kicker"
              },
              "\n",
              {
                "tag": "h1",
                "children": [
                  "The Grand Final venue in Cambridge"
                ]
              },
              "\n",
              {
                "tag": "p",
                "children": [
                  "The first Invention World Cup Grand Final takes place on ",
                  {
                    "tag": "b",
                    "children": [
                      "Tuesday 24 August 2027"
                    ]
                  },
                  " at the McCrum Lecture Theatre, Corpus Christi College, Cambridge."
                ]
              },
              "\n"
            ],
            "className": "wrap"
          }
        ],
        "className": "page-head"
      },
      "\n",
      {
        "tag": "div",
        "children": [
          "\n",
          {
            "tag": "img",
            "children": [],
            "className": "wide-photo",
            "src": "/__l5e/assets-v1/df7974e5-8133-4377-b22e-335c65d53590/iwcup-cambridge-backs-kings-college.webp",
            "alt": "Punts on the River Cam beside the Backs in Cambridge, with King's College Chapel in the distance"
          },
          "\n",
          {
            "tag": "section",
            "children": [
              "\n",
              {
                "tag": "h2",
                "children": [
                  "The Grand Final at a glance"
                ],
                "id": "venue-glance-title",
                "className": "sr-only"
              },
              "\n",
              {
                "tag": "div",
                "children": [
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          "24.08.2027"
                        ],
                        "className": "glance-n"
                      },
                      {
                        "tag": "div",
                        "children": [
                          "Tuesday 24 August 2027, one day"
                        ],
                        "className": "glance-l"
                      }
                    ],
                    "className": "glance-item"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          "150"
                        ],
                        "className": "glance-n"
                      },
                      {
                        "tag": "div",
                        "children": [
                          "Seats: the whole venue capacity"
                        ],
                        "className": "glance-l"
                      }
                    ],
                    "className": "glance-item"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          "12 + 2"
                        ],
                        "className": "glance-n"
                      },
                      {
                        "tag": "div",
                        "children": [
                          "Minutes per finalist: presentation and questions"
                        ],
                        "className": "glance-l"
                      }
                    ],
                    "className": "glance-item"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          "£5,000"
                        ],
                        "className": "glance-n"
                      },
                      {
                        "tag": "div",
                        "children": [
                          "Grand Prize"
                        ],
                        "className": "glance-l"
                      }
                    ],
                    "className": "glance-item"
                  },
                  "\n"
                ],
                "className": "glance venue-glance"
              },
              "\n"
            ],
            "id": "glance"
          },
          "\n",
          {
            "tag": "section",
            "children": [
              "\n",
              {
                "tag": "div",
                "children": [
                  "The venue"
                ],
                "className": "kicker"
              },
              "\n",
              {
                "tag": "h2",
                "children": [
                  "McCrum Lecture Theatre, Corpus Christi College"
                ],
                "id": "venue-title",
                "className": "sec-title"
              },
              "\n",
              {
                "tag": "div",
                "children": [
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      "\n",
                      {
                        "tag": "ul",
                        "children": [
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "b",
                                "children": [
                                  "150 tiered seats"
                                ]
                              },
                              " with fold-away writing desks"
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              "Built-in audio-visual and projection equipment"
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              "Disabled access"
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              "A foyer for registration and refreshments, for up to about 70 people"
                            ]
                          },
                          "\n"
                        ],
                        "className": "ticks"
                      },
                      "\n",
                      {
                        "tag": "p",
                        "children": [
                          "The 150 seats are the entire capacity of the venue."
                        ],
                        "className": "panel-note"
                      },
                      "\n"
                    ],
                    "className": "panel"
                  },
                  "\n",
                  {
                    "tag": "figure",
                    "children": [
                      {
                        "tag": "img",
                        "children": [],
                        "src": "/__l5e/assets-v1/f9cf180e-2c7a-482d-865e-6af54852b77b/iwcup-mccrum-auditorium.webp",
                        "alt": "Rows of tiered red seats with fold-away writing desks in the McCrum Lecture Theatre"
                      },
                      {
                        "tag": "figcaption",
                        "children": [
                          "The auditorium: 150 tiered seats"
                        ]
                      }
                    ],
                    "className": "venue-fig"
                  },
                  "\n"
                ],
                "className": "two-col venue-cols"
              },
              "\n",
              {
                "tag": "div",
                "children": [
                  "\n",
                  {
                    "tag": "figure",
                    "children": [
                      {
                        "tag": "img",
                        "children": [],
                        "src": "/__l5e/assets-v1/4badab62-8692-437d-a21d-895b1d5537c2/iwcup-mccrum-foyer.webp",
                        "alt": "The McCrum foyer, with a registration table and windows onto the courtyard beside The Eagle"
                      },
                      {
                        "tag": "figcaption",
                        "children": [
                          "The foyer, for registration and refreshments"
                        ]
                      }
                    ],
                    "className": "venue-fig"
                  },
                  "\n",
                  {
                    "tag": "figure",
                    "children": [
                      {
                        "tag": "img",
                        "children": [],
                        "src": "/__l5e/assets-v1/09168ba6-06e4-47f8-8d93-7685fca537a5/iwcup-corpus-new-court.jpg",
                        "alt": "New Court and the chapel of Corpus Christi College, Cambridge"
                      },
                      {
                        "tag": "figcaption",
                        "children": [
                          "Corpus Christi College, Cambridge"
                        ]
                      }
                    ],
                    "className": "venue-fig"
                  },
                  "\n"
                ],
                "className": "venue-gallery"
              },
              "\n"
            ],
            "id": "venue"
          },
          "\n",
          {
            "tag": "section",
            "children": [
              "\n",
              {
                "tag": "div",
                "children": [
                  "On the day"
                ],
                "className": "kicker"
              },
              "\n",
              {
                "tag": "h2",
                "children": [
                  "What happens at the Grand Final"
                ],
                "id": "day-title",
                "className": "sec-title"
              },
              "\n",
              {
                "tag": "ol",
                "children": [
                  "\n",
                  {
                    "tag": "li",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          "1"
                        ],
                        "className": "stage-n"
                      },
                      {
                        "tag": "h3",
                        "children": [
                          "Finalist presentations"
                        ]
                      },
                      {
                        "tag": "p",
                        "children": [
                          "Each finalist gives a 12-minute presentation, followed by 2 minutes of questions from the judges."
                        ]
                      }
                    ],
                    "className": "stage"
                  },
                  "\n",
                  {
                    "tag": "li",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          "2"
                        ],
                        "className": "stage-n"
                      },
                      {
                        "tag": "h3",
                        "children": [
                          "Projects on show"
                        ]
                      },
                      {
                        "tag": "p",
                        "children": [
                          "Finalists show their projects to the judges and guests."
                        ]
                      }
                    ],
                    "className": "stage"
                  },
                  "\n",
                  {
                    "tag": "li",
                    "children": [
                      {
                        "tag": "div",
                        "children": [
                          "3"
                        ],
                        "className": "stage-n"
                      },
                      {
                        "tag": "h3",
                        "children": [
                          "Awards ceremony"
                        ]
                      },
                      {
                        "tag": "p",
                        "children": [
                          "The judges name a Champion, a first runner-up and a second runner-up. The Champion wins the £5,000 Grand Prize."
                        ]
                      }
                    ],
                    "className": "stage stage-final"
                  },
                  "\n"
                ],
                "className": "stages venue-day"
              },
              "\n",
              {
                "tag": "p",
                "children": [
                  "Finalists submit their final report by 31 July 2027. ",
                  {
                    "tag": "a",
                    "children": [
                      "How the competition works"
                    ],
                    "href": "/iwcup/competition#format"
                  },
                  " · ",
                  {
                    "tag": "a",
                    "children": [
                      "The awards"
                    ],
                    "href": "/iwcup/awards"
                  }
                ],
                "className": "note"
              },
              "\n"
            ],
            "id": "on-the-day"
          },
          "\n",
          {
            "tag": "section",
            "children": [
              "\n",
              {
                "tag": "div",
                "children": [
                  "Getting there"
                ],
                "className": "kicker"
              },
              "\n",
              {
                "tag": "h2",
                "children": [
                  "Finding the McCrum Lecture Theatre"
                ],
                "id": "there-title",
                "className": "sec-title"
              },
              "\n",
              {
                "tag": "div",
                "children": [
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      "\n",
                      {
                        "tag": "p",
                        "children": [
                          "The McCrum Lecture Theatre is on ",
                          {
                            "tag": "b",
                            "children": [
                              "Bene't Street"
                            ]
                          },
                          " in central Cambridge. Enter through the courtyard beside The Eagle pub."
                        ]
                      },
                      "\n"
                    ],
                    "className": "panel"
                  },
                  "\n",
                  {
                    "tag": "figure",
                    "children": [
                      {
                        "tag": "img",
                        "children": [],
                        "src": "/__l5e/assets-v1/6f01cd89-37ab-4094-beaf-b49af525cd83/iwcup-cambridge-benet-street-eagle.webp",
                        "alt": "Bene't Street in Cambridge, looking towards The Eagle pub"
                      },
                      {
                        "tag": "figcaption",
                        "children": [
                          "Bene't Street, looking towards The Eagle"
                        ]
                      }
                    ],
                    "className": "venue-fig is-portrait"
                  },
                  "\n"
                ],
                "className": "two-col venue-cols"
              },
              "\n"
            ],
            "id": "getting-there"
          },
          "\n",
          {
            "tag": "section",
            "children": [
              "\n",
              {
                "tag": "div",
                "children": [
                  "Cambridge"
                ],
                "className": "kicker"
              },
              "\n",
              {
                "tag": "h2",
                "children": [
                  "A historic city for the first Grand Final"
                ],
                "id": "cambridge-title",
                "className": "sec-title"
              },
              "\n",
              {
                "tag": "div",
                "children": [
                  "\n",
                  {
                    "tag": "figure",
                    "children": [
                      {
                        "tag": "img",
                        "children": [],
                        "src": "/__l5e/assets-v1/c378fd8f-9952-43fd-b617-3d45c84ebe45/iwcup-cambridge-kings-parade.webp",
                        "alt": "King's Parade in central Cambridge, with Great St Mary's Church and historic shopfronts"
                      },
                      {
                        "tag": "figcaption",
                        "children": [
                          "King's Parade, in the city centre"
                        ]
                      }
                    ],
                    "className": "venue-fig"
                  },
                  "\n",
                  {
                    "tag": "figure",
                    "children": [
                      {
                        "tag": "img",
                        "children": [],
                        "src": "/__l5e/assets-v1/12a8d1ce-0623-4ddb-9a66-d6a04831e463/iwcup-cambridge-punting-clare-bridge.webp",
                        "alt": "Punts on the River Cam passing under Clare Bridge"
                      },
                      {
                        "tag": "figcaption",
                        "children": [
                          "Punts on the River Cam at Clare Bridge"
                        ]
                      }
                    ],
                    "className": "venue-fig"
                  },
                  "\n"
                ],
                "className": "venue-gallery"
              },
              "\n",
              {
                "tag": "p",
                "children": [
                  "Photos via Wikimedia Commons, resized: the Backs by ",
                  {
                    "tag": "a",
                    "children": [
                      "Christopher Hilton"
                    ],
                    "href": "https://commons.wikimedia.org/wiki/File:Cambridge,_King%27s_College_and_the_Backs_-_geograph.org.uk_-_2540261.jpg"
                  },
                  ", King's Parade by ",
                  {
                    "tag": "a",
                    "children": [
                      "Ben Keating"
                    ],
                    "href": "https://commons.wikimedia.org/wiki/File:King%27s_Parade,_Cambridge_-_geograph.org.uk_-_3166949.jpg"
                  },
                  " and the River Cam by ",
                  {
                    "tag": "a",
                    "children": [
                      "Peter Trimming"
                    ],
                    "href": "https://commons.wikimedia.org/wiki/File:Punting_on_the_River_Cam,_Cambridge_-_geograph.org.uk_-_1954566.jpg"
                  },
                  ", all ",
                  {
                    "tag": "a",
                    "children": [
                      "CC BY-SA 2.0"
                    ],
                    "href": "https://creativecommons.org/licenses/by-sa/2.0/"
                  },
                  "; Bene't Street by ",
                  {
                    "tag": "a",
                    "children": [
                      "Txllxt TxllxT"
                    ],
                    "href": "https://commons.wikimedia.org/wiki/File:Cambridge_-_Bene%27t_Street_-_View_WSW_towards_%27The_Eagle%27,_where_the_discovery_of_DNA_was_first_made_public.jpg"
                  },
                  ", ",
                  {
                    "tag": "a",
                    "children": [
                      "CC BY-SA 4.0"
                    ],
                    "href": "https://creativecommons.org/licenses/by-sa/4.0/"
                  },
                  "; Corpus Christi College by ",
                  {
                    "tag": "a",
                    "children": [
                      "Diliff"
                    ],
                    "href": "https://commons.wikimedia.org/wiki/File:Corpus_Christi_College_New_Court,_Cambridge,_UK_-_Diliff.jpg"
                  },
                  ", ",
                  {
                    "tag": "a",
                    "children": [
                      "CC BY-SA 3.0"
                    ],
                    "href": "https://creativecommons.org/licenses/by-sa/3.0/"
                  },
                  "."
                ],
                "className": "photo-credits"
              },
              "\n"
            ],
            "id": "cambridge"
          },
          "\n",
          {
            "tag": "p",
            "children": [
              " ",
              {
                "tag": "a",
                "children": [
                  "How it works"
                ],
                "className": "btn outline",
                "href": "/iwcup/competition"
              }
            ],
            "className": "cta-row page-cta"
          },
          "\n"
        ],
        "className": "wrap"
      },
      "\n"
    ]
  },
  "awards": {
    "title": "Awards",
    "nodes": [
      "\n",
      {
        "tag": "div",
        "children": [
          {
            "tag": "div",
            "children": [
              "\n",
              {
                "tag": "div",
                "children": [
                  "Awards"
                ],
                "className": "kicker"
              },
              "\n",
              {
                "tag": "h1",
                "children": [
                  "Awards"
                ]
              },
              "\n",
              {
                "tag": "p",
                "children": [
                  "Medals are awarded at the regional round, graded by region. At the Grand Final, judges name a Champion, a first runner-up and a second runner-up, and the Champion wins the £5,000 Grand Prize."
                ]
              },
              "\n"
            ],
            "className": "wrap"
          }
        ],
        "className": "page-head"
      },
      "\n",
      {
        "tag": "div",
        "children": [
          "\n",
          {
            "tag": "section",
            "children": [
              "\n",
              {
                "tag": "h2",
                "children": [
                  "Regional medals, Grand Final placings and the Grand Prize"
                ],
                "className": "sec-title"
              },
              "\n",
              {
                "tag": "div",
                "children": [
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      "\n",
                      {
                        "tag": "h3",
                        "children": [
                          "Regional medals"
                        ]
                      },
                      "\n",
                      {
                        "tag": "p",
                        "children": [
                          "Gold, Silver and Bronze are awarded at the regional round, graded within each region against the published judging criteria."
                        ]
                      },
                      "\n",
                      {
                        "tag": "ul",
                        "children": [
                          {
                            "tag": "li",
                            "children": [
                              "Gold"
                            ]
                          },
                          {
                            "tag": "li",
                            "children": [
                              "Silver"
                            ]
                          },
                          {
                            "tag": "li",
                            "children": [
                              "Bronze"
                            ]
                          }
                        ],
                        "className": "medals"
                      },
                      "\n"
                    ],
                    "className": "award"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      "\n",
                      {
                        "tag": "h3",
                        "children": [
                          "Grand Final placings"
                        ]
                      },
                      "\n",
                      {
                        "tag": "p",
                        "children": [
                          "At the Grand Final in Cambridge, the judges name:"
                        ]
                      },
                      "\n",
                      {
                        "tag": "ul",
                        "children": [
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "b",
                                "children": [
                                  "Champion"
                                ]
                              }
                            ]
                          },
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "b",
                                "children": [
                                  "First runner-up"
                                ]
                              }
                            ]
                          },
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "b",
                                "children": [
                                  "Second runner-up"
                                ]
                              }
                            ]
                          }
                        ],
                        "className": "ticks"
                      },
                      "\n"
                    ],
                    "className": "award"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      "\n",
                      {
                        "tag": "h3",
                        "children": [
                          "World Cup Grand Prize"
                        ]
                      },
                      "\n",
                      {
                        "tag": "div",
                        "children": [
                          "£5,000"
                        ],
                        "className": "prize"
                      },
                      "\n",
                      {
                        "tag": "p",
                        "children": [
                          "For the Grand Final Champion. For a team, the prize is shared by the whole team."
                        ]
                      },
                      "\n"
                    ],
                    "className": "award award-prize"
                  },
                  "\n"
                ],
                "className": "awards"
              },
              "\n"
            ],
            "id": "awards"
          },
          "\n",
          {
            "tag": "p",
            "children": [
              "Entries are judged against the same published criteria at every stage. See ",
              {
                "tag": "a",
                "children": [
                  "how entries are judged"
                ],
                "href": "/iwcup/competition#judging"
              },
              "."
            ],
            "className": "note"
          },
          "\n",
          "\n"
        ],
        "className": "wrap"
      },
      "\n"
    ]
  },
  "safeguarding": {
    "title": "Safeguarding Policy",
    "nodes": [
      "\n",
      {
        "tag": "div",
        "children": [
          "\n",
          {
            "tag": "section",
            "children": [
              "\n",
              {
                "tag": "div",
                "children": [
                  "Safeguarding"
                ],
                "className": "kicker"
              },
              "\n",
              {
                "tag": "h2",
                "children": [
                  "Keeping young participants safe"
                ],
                "className": "sec-title"
              },
              "\n",
              {
                "tag": "p",
                "children": [
                  "Participants range from 10 to 25 years old, so children and adults take part in the same competition. These commitments apply at every stage."
                ],
                "className": "sec-sub"
              },
              "\n",
              {
                "tag": "div",
                "children": [
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "h3",
                        "children": [
                          "A responsible adult for every young participant"
                        ]
                      },
                      {
                        "tag": "p",
                        "children": [
                          "Every team names a teacher or parent as its contact adult. Registering anyone under 18 needs confirmation that a parent, guardian or teacher agrees, and entries with a member aged 10–13 must be submitted by that adult."
                        ]
                      }
                    ],
                    "className": "safe"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "h3",
                        "children": [
                          "Parental consent"
                        ]
                      },
                      {
                        "tag": "p",
                        "children": [
                          "Signed consent from a parent or guardian is required before a participant under 18 takes part in judging or attends a regional round or the Grand Final."
                        ]
                      }
                    ],
                    "className": "safe"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "h3",
                        "children": [
                          "Vetted adults"
                        ]
                      },
                      {
                        "tag": "p",
                        "children": [
                          "Staff, volunteers and judges who work with under-18s have background checks (such as DBS checks in the UK). Adult participants are never left alone with under-18s."
                        ]
                      }
                    ],
                    "className": "safe"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "h3",
                        "children": [
                          "Travel and accommodation"
                        ]
                      },
                      {
                        "tag": "p",
                        "children": [
                          "Participants under 18 travel with a parent, guardian or accompanying teacher. Accommodation for under-18s is kept separate from adult participants."
                        ]
                      }
                    ],
                    "className": "safe"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "h3",
                        "children": [
                          "Safe projects"
                        ]
                      },
                      {
                        "tag": "p",
                        "children": [
                          "Every project goes through a safety review. Projects involving human participants, animals or hazardous materials complete extra safety forms before work continues."
                        ]
                      }
                    ],
                    "className": "safe"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "h3",
                        "children": [
                          "Insurance and data protection"
                        ]
                      },
                      {
                        "tag": "p",
                        "children": [
                          "Events are covered by appropriate insurance. Personal data, especially of young people, is handled under our ",
                          {
                            "tag": "a",
                            "children": [
                              "Privacy Policy"
                            ],
                            "href": "/iwcup/privacy"
                          },
                          "."
                        ]
                      }
                    ],
                    "className": "safe"
                  },
                  "\n"
                ],
                "className": "safe-grid"
              },
              "\n",
              {
                "tag": "p",
                "children": [
                  "The full policy below follows the International Child Safeguarding Standards and the UN Convention on the Rights of the Child."
                ],
                "className": "note"
              },
              "\n"
            ],
            "id": "summary",
            "className": "sg-summary"
          },
          "\n"
        ],
        "className": "wrap"
      },
      "\n",
      {
        "tag": "div",
        "children": [
          "\n",
          {
            "tag": "div",
            "children": [
              "\n",
              {
                "tag": "article",
                "children": [
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      "Safeguarding"
                    ],
                    "className": "kicker"
                  },
                  "\n",
                  {
                    "tag": "h1",
                    "children": [
                      "Safeguarding Policy"
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "Version 2026-11-30 · Applies to registration, Zoom interviews, regional rounds and the Grand Final"
                    ],
                    "className": "doc-meta"
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "This is a translation for convenience; the English version prevails."
                    ],
                    "className": "doc-translation-note"
                  },
                  "\n",
                  {
                    "tag": "nav",
                    "children": [
                      "\n",
                      {
                        "tag": "ol",
                        "children": [
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "a",
                                "children": [
                                  "Our commitment"
                                ],
                                "href": "/iwcup/safeguarding#commitment"
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "a",
                                "children": [
                                  "Standards we follow"
                                ],
                                "href": "/iwcup/safeguarding#standards"
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "a",
                                "children": [
                                  "How to raise a concern"
                                ],
                                "href": "/iwcup/safeguarding#concern"
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "a",
                                "children": [
                                  "Standard 1 · Policy"
                                ],
                                "href": "/iwcup/safeguarding#policy"
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "a",
                                "children": [
                                  "Standard 2 · People"
                                ],
                                "href": "/iwcup/safeguarding#people"
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "a",
                                "children": [
                                  "Standard 3 · Procedures"
                                ],
                                "href": "/iwcup/safeguarding#procedures"
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "a",
                                "children": [
                                  "Standard 4 · Accountability"
                                ],
                                "href": "/iwcup/safeguarding#accountability"
                              }
                            ]
                          },
                          "\n"
                        ]
                      },
                      "\n"
                    ],
                    "className": "doc-toc"
                  },
                  "\n",
                  {
                    "tag": "h2",
                    "children": [
                      "1. Our commitment"
                    ],
                    "id": "commitment"
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "The Invention World Cup is open to young people aged 10 to 25, so children and adults take part in the same competition. Every child has the right to be protected from harm. The welfare of anyone under 18 always comes first, whatever their age, disability, gender, race, religion or belief, or sexual orientation."
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "The competition is organised by the ",
                      {
                        "tag": "b",
                        "children": [
                          "Hong Kong Innovative STEAM Research Association (HKISRA)"
                        ]
                      },
                      " ",
                      {
                        "tag": "span",
                        "children": [
                          "（香港創新科技教育研究聯會）"
                        ]
                      },
                      ", which also runs the Hong Kong regional competition. ",
                      {
                        "tag": "b",
                        "children": [
                          "Solar Trinity Science Limited"
                        ]
                      },
                      " ",
                      {
                        "tag": "span",
                        "children": [
                          "（晴曦科學有限公司）"
                        ]
                      },
                      ", a company incorporated in Hong Kong, is the competition's distributor."
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "This policy applies to everyone involved in the competition: organisers and regional hosts, staff, volunteers, judges, sponsors and partners at events, contact adults, and adult participants aged 18–25."
                    ]
                  },
                  "\n",
                  {
                    "tag": "h2",
                    "children": [
                      "2. Standards we follow"
                    ],
                    "id": "standards"
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "This policy is built on internationally recognised standards and on the law in each place where we run activities:"
                    ]
                  },
                  "\n",
                  {
                    "tag": "ul",
                    "children": [
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "The International Child Safeguarding Standards"
                            ]
                          },
                          " (Keeping Children Safe). This policy is organised around their four standards: Policy, People, Procedures and Accountability."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "The UN Convention on the Rights of the Child"
                            ]
                          },
                          ", in particular the right of every child to protection from all forms of violence, abuse and exploitation."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "United Kingdom"
                            ]
                          },
                          " (Grand Final and Europe regional round): ",
                          {
                            "tag": "i",
                            "children": [
                              "Working Together to Safeguard Children 2023"
                            ]
                          },
                          ", the statutory guidance for England, NSPCC good-practice guidance, and the disclosure and barring (DBS) system."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Hong Kong"
                            ]
                          },
                          " (Asia regional round): the ",
                          {
                            "tag": "i",
                            "children": [
                              "Mandatory Reporting of Child Abuse Ordinance"
                            ]
                          },
                          " (Cap. 650), in force since 20 January 2026. Specified professionals involved in our activities, such as teachers and social workers, keep their legal duty to report suspected serious child abuse."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Americas and online regions:"
                            ]
                          },
                          " the child-protection and reporting law of the country where each activity takes place. ",
                          {
                            "tag": "span",
                            "children": [
                              "[TO CONFIRM once the Americas host city is chosen]"
                            ],
                            "className": "tbc"
                          }
                        ]
                      },
                      "\n"
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "Where these differ, we follow whichever gives the child the greater protection."
                    ]
                  },
                  "\n",
                  {
                    "tag": "h2",
                    "children": [
                      "3. How to raise a concern"
                    ],
                    "id": "concern"
                  },
                  "\n",
                  {
                    "tag": "ul",
                    "children": [
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Designated Safeguarding Lead:"
                            ]
                          },
                          " ",
                          {
                            "tag": "span",
                            "children": [
                              "[TO CONFIRM: name]"
                            ],
                            "className": "tbc"
                          }
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Deputy Safeguarding Lead:"
                            ]
                          },
                          " ",
                          {
                            "tag": "span",
                            "children": [
                              "[TO CONFIRM: name]"
                            ],
                            "className": "tbc"
                          }
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Contact:"
                            ]
                          },
                          " ",
                          {
                            "tag": "span",
                            "children": [
                              "[TO CONFIRM: email and phone, monitored during the competition season]"
                            ],
                            "className": "tbc"
                          }
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "At events:"
                            ]
                          },
                          " a named safeguarding officer is on site and introduced at the start of every event."
                        ]
                      },
                      "\n"
                    ],
                    "className": "doc-facts"
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      {
                        "tag": "b",
                        "children": [
                          "If a child is in immediate danger, call the emergency services first:"
                        ]
                      },
                      " 999 in the UK, 999 in Hong Kong, 911 in the United States and Canada, or the local emergency number."
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "Anyone, including a participant, can raise a concern about a young person's safety or about the behaviour of an adult. Tell the safeguarding lead as soon as possible. Every concern is taken seriously, recorded, and handled confidentially. It is shared only with people who need to know, and referred to the police or children's services when needed. People who raise a concern in good faith will not be treated unfairly."
                    ]
                  },
                  "\n",
                  {
                    "tag": "h2",
                    "children": [
                      "4. Standard 1 · Policy"
                    ],
                    "id": "policy"
                  },
                  "\n",
                  {
                    "tag": "ul",
                    "children": [
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "This policy is published on our website and linked from the registration form. Everyone who registers confirms they have read it."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "A child-friendly summary is given to young participants before events. ",
                          {
                            "tag": "span",
                            "children": [
                              "[TO CONFIRM: summary to be written]"
                            ],
                            "className": "tbc"
                          }
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "The committee of the Hong Kong Innovative STEAM Research Association is responsible for this policy and for making sure it is followed."
                        ]
                      },
                      "\n"
                    ]
                  },
                  "\n",
                  {
                    "tag": "h2",
                    "children": [
                      "5. Standard 2 · People"
                    ],
                    "id": "people"
                  },
                  "\n",
                  {
                    "tag": "ul",
                    "children": [
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Safer recruitment:"
                            ]
                          },
                          " staff, volunteers and judges who work with under-18s have appropriate background checks. In the UK that is an enhanced DBS check; elsewhere it is the local equivalent. We also take references for staff and volunteers."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Code of conduct:"
                            ]
                          },
                          " everyone working at an event agrees to a code of conduct before they start. It covers appropriate language and contact, and professional boundaries."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Training:"
                            ]
                          },
                          " everyone working with participants receives a safeguarding briefing. The safeguarding lead has formal safeguarding training."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "No one-to-one contact:"
                            ]
                          },
                          " no adult, including adult participants aged 18–25, is alone with an under-18 participant. Meetings happen in open, visible spaces, or with a second adult present."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "A responsible adult for every young participant:"
                            ]
                          },
                          " every team names a teacher or parent as its contact adult. Only an individual entrant aged 18 or over may be their own contact."
                        ]
                      },
                      "\n"
                    ]
                  },
                  "\n",
                  {
                    "tag": "h2",
                    "children": [
                      "6. Standard 3 · Procedures"
                    ],
                    "id": "procedures"
                  },
                  "\n",
                  {
                    "tag": "h3",
                    "children": [
                      "Registration and consent"
                    ]
                  },
                  "\n",
                  {
                    "tag": "ul",
                    "children": [
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "When a team includes anyone under 18, the person registering must confirm that a parent, guardian or teacher of each such member knows about the registration and agrees to it."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "If any member is aged 10–13, the registration must be submitted by the team's teacher or parent."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "We collect only the data we need, for example age on 1 August 2027 rather than date of birth. See our ",
                          {
                            "tag": "a",
                            "children": [
                              "Privacy Policy"
                            ],
                            "href": "/iwcup/privacy"
                          },
                          "."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "Signed consent from a parent or guardian is required before a participant under 18 takes part in judging, or attends a regional round or the Grand Final."
                        ]
                      },
                      "\n"
                    ]
                  },
                  "\n",
                  {
                    "tag": "h3",
                    "children": [
                      "Online sessions"
                    ]
                  },
                  "\n",
                  {
                    "tag": "ul",
                    "children": [
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "Zoom interviews use video calls managed by the organisers. At least two adults from the organising team or judging panel are present in every session with under-18s."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "Staff and judges contact participants only through official competition channels, and copy in the contact adult when writing to anyone under 18."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "Sessions are not recorded unless participants, and parents or guardians for under-18s, have agreed in advance."
                        ]
                      },
                      "\n"
                    ]
                  },
                  "\n",
                  {
                    "tag": "h3",
                    "children": [
                      "Regional rounds and the Grand Final"
                    ]
                  },
                  "\n",
                  {
                    "tag": "ul",
                    "children": [
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "Participants under 18 are accompanied by a parent, guardian or teacher, who stays responsible for them throughout the event."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "Venues have clear sign-in and sign-out, a quiet space, first aid, and a risk assessment completed before the event."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "The T1 (10–14), T2 (15–18) and T3 (19–25) tiers present in separate judging sessions."
                        ]
                      },
                      "\n"
                    ]
                  },
                  "\n",
                  {
                    "tag": "h3",
                    "children": [
                      "Travel and accommodation"
                    ]
                  },
                  "\n",
                  {
                    "tag": "ul",
                    "children": [
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "Participants under 18 travel with a parent, guardian or accompanying teacher."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "Where the competition arranges accommodation, rooms for under-18s are separate from adult participants and never shared with unrelated adults."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "Visa invitation letters for the Grand Final are issued in April 2027, and also cover the accompanying adults of under-18s."
                        ]
                      },
                      "\n"
                    ]
                  },
                  "\n",
                  {
                    "tag": "h3",
                    "children": [
                      "Project safety"
                    ]
                  },
                  "\n",
                  {
                    "tag": "ul",
                    "children": [
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "Every project goes through a safety review at registration."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "Projects involving human participants, animals, hazardous chemicals, biological agents or dangerous equipment complete extra safety forms. They must be supervised by a qualified adult before work continues."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "Research with human participants needs their informed consent, and also their parents' consent for anyone under 18."
                        ]
                      },
                      "\n"
                    ]
                  },
                  "\n",
                  {
                    "tag": "h3",
                    "children": [
                      "Photos, video and online safety"
                    ]
                  },
                  "\n",
                  {
                    "tag": "ul",
                    "children": [
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "We ask for consent before taking or publishing photos or video of under-18s, and anyone can opt out."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "We never publish under-18s' contact details, and we use first names with team names where possible."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "Any online space we run for participants is moderated, and adults do not contact under-18s through private messages."
                        ]
                      },
                      "\n"
                    ]
                  },
                  "\n",
                  {
                    "tag": "h2",
                    "children": [
                      "7. Standard 4 · Accountability"
                    ],
                    "id": "accountability"
                  },
                  "\n",
                  {
                    "tag": "ul",
                    "children": [
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "All safeguarding concerns, and the actions taken, are recorded securely and kept confidential."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "After every event, the safeguarding lead reviews any incidents and what can be improved."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "We review this policy at least once a year, after any serious incident, and when the law changes."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "All events are covered by appropriate public liability and event insurance. ",
                          {
                            "tag": "span",
                            "children": [
                              "[TO CONFIRM: insurer and cover]"
                            ],
                            "className": "tbc"
                          }
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "Partners who run activities with us, such as regional hosts (including the Hong Kong Innovative STEAM Research Association) and host venues, agree to follow this policy or an equivalent one."
                        ]
                      },
                      "\n"
                    ]
                  },
                  "\n"
                ],
                "className": "doc-body"
              },
              "\n"
            ],
            "className": "wrap"
          },
          "\n"
        ],
        "className": "doc"
      },
      "\n"
    ]
  },
  "sponsor": {
    "title": "Become a partner",
    "nodes": [
      "\n",
      {
        "tag": "div",
        "children": [
          {
            "tag": "div",
            "children": [
              "\n",
              {
                "tag": "div",
                "children": [
                  "Partnership"
                ],
                "className": "kicker"
              },
              "\n",
              {
                "tag": "h1",
                "children": [
                  "Become a partner"
                ]
              },
              "\n",
              {
                "tag": "p",
                "children": [
                  "Support young inventors aged 10–25 and put your organisation in front of finalists, judges and guests at the Grand Final in Cambridge."
                ]
              },
              "\n"
            ],
            "className": "wrap"
          }
        ],
        "className": "page-head"
      },
      "\n",
      {
        "tag": "div",
        "children": [
          "\n",
          {
            "tag": "section",
            "children": [
              "\n",
              {
                "tag": "h2",
                "children": [
                  "Partnership levels"
                ],
                "className": "sec-title"
              },
              "\n",
              {
                "tag": "div",
                "children": [
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "h3",
                        "children": [
                          "Platinum Partner"
                        ],
                        "className": "tier-k"
                      },
                      {
                        "tag": "p",
                        "children": [
                          {
                            "tag": "a",
                            "children": [
                              "Contact us for details"
                            ],
                            "href": "/iwcup/sponsor#enquiry"
                          }
                        ],
                        "className": "tier-ask"
                      },
                      {
                        "tag": "p",
                        "children": [
                          "A 15-minute presentation at the closed-door pre-final symposium in Cambridge, held before the finalist list is announced, to present your latest projects to finalists, judges and guests."
                        ]
                      }
                    ],
                    "className": "tier-card tier-main"
                  },
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      {
                        "tag": "h3",
                        "children": [
                          "Partner"
                        ],
                        "className": "tier-k"
                      },
                      {
                        "tag": "p",
                        "children": [
                          {
                            "tag": "a",
                            "children": [
                              "Contact us for details"
                            ],
                            "href": "/iwcup/sponsor#enquiry"
                          }
                        ],
                        "className": "tier-ask"
                      },
                      {
                        "tag": "p",
                        "children": [
                          "Logo placement in the Partners section of the competition website."
                        ]
                      }
                    ],
                    "className": "tier-card"
                  },
                  "\n"
                ],
                "className": "tiers"
              },
              "\n",
              {
                "tag": "p",
                "children": [
                  "Partners do not need to enter a team in the competition."
                ],
                "className": "note"
              },
              "\n"
            ],
            "id": "tiers"
          },
          "\n",
          {
            "tag": "section",
            "children": [
              "\n",
              {
                "tag": "h2",
                "children": [
                  "Partnership enquiry"
                ],
                "className": "sec-title"
              },
              "\n",
              {
                "tag": "p",
                "children": [
                  "Send us a few details and our team will reply with the partnership pack and next steps. This is an enquiry only: nothing is charged."
                ],
                "className": "sec-sub"
              },
              "\n",
              {
                "tag": "div",
                "children": [
                  "\n",
                  "\n",
                  "\n"
                ],
                "className": "reg-wrap"
              },
              "\n"
            ],
            "id": "enquiry"
          },
          "\n"
        ],
        "className": "wrap"
      },
      "\n",
      {
        "tag": "section",
        "id": "enquiry-link",
        "children": [
          {
            "tag": "p",
            "children": [
              "Partnership enquiries are handled by the Invention World Cup organisers on their official website."
            ]
          },
          {
            "tag": "a",
            "href": "https://iwcup.com/sponsor#enquiry",
            "children": [
              "Open the official partnership enquiry form ↗"
            ]
          }
        ]
      }
    ]
  },
  "privacy": {
    "title": "Privacy Policy",
    "nodes": [
      "\n",
      {
        "tag": "div",
        "children": [
          "\n",
          {
            "tag": "div",
            "children": [
              "\n",
              {
                "tag": "article",
                "children": [
                  "\n",
                  {
                    "tag": "div",
                    "children": [
                      "Privacy"
                    ],
                    "className": "kicker"
                  },
                  "\n",
                  {
                    "tag": "h1",
                    "children": [
                      "Privacy Policy"
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "Version 2026-12-11 · Applies to the Invention World Cup 2027 website and registration"
                    ],
                    "className": "doc-meta"
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "This is a translation for convenience; the English version prevails."
                    ],
                    "className": "doc-translation-note"
                  },
                  "\n",
                  {
                    "tag": "nav",
                    "children": [
                      "\n",
                      {
                        "tag": "ol",
                        "children": [
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "a",
                                "children": [
                                  "Who we are"
                                ],
                                "href": "/iwcup/privacy#who"
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "a",
                                "children": [
                                  "Standards we follow"
                                ],
                                "href": "/iwcup/privacy#standards"
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "a",
                                "children": [
                                  "What we collect"
                                ],
                                "href": "/iwcup/privacy#collect"
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "a",
                                "children": [
                                  "Entrant accounts"
                                ],
                                "href": "/iwcup/privacy#accounts"
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "a",
                                "children": [
                                  "Why we use it, and our legal basis"
                                ],
                                "href": "/iwcup/privacy#why"
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "a",
                                "children": [
                                  "Participants under 18"
                                ],
                                "href": "/iwcup/privacy#children"
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "a",
                                "children": [
                                  "Who we share it with"
                                ],
                                "href": "/iwcup/privacy#share"
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "a",
                                "children": [
                                  "Where it is stored"
                                ],
                                "href": "/iwcup/privacy#transfers"
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "a",
                                "children": [
                                  "How long we keep it"
                                ],
                                "href": "/iwcup/privacy#keep"
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "a",
                                "children": [
                                  "How we protect it"
                                ],
                                "href": "/iwcup/privacy#security"
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "a",
                                "children": [
                                  "Your rights"
                                ],
                                "href": "/iwcup/privacy#rights"
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "a",
                                "children": [
                                  "Cookies"
                                ],
                                "href": "/iwcup/privacy#cookies"
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "a",
                                "children": [
                                  "Personal Information Collection Statement (Hong Kong)"
                                ],
                                "href": "/iwcup/privacy#pics"
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "li",
                            "children": [
                              {
                                "tag": "a",
                                "children": [
                                  "Changes and contact"
                                ],
                                "href": "/iwcup/privacy#changes"
                              }
                            ]
                          },
                          "\n"
                        ]
                      },
                      "\n"
                    ],
                    "className": "doc-toc"
                  },
                  "\n",
                  {
                    "tag": "h2",
                    "children": [
                      "1. Who we are"
                    ],
                    "id": "who"
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "The Invention World Cup is a global science and invention competition for young people aged 10–25, with regional rounds in Asia, Europe and the Americas and the 2027 Grand Final held in Cambridge, United Kingdom. The competition, including the Grand Final, is organised by the ",
                      {
                        "tag": "b",
                        "children": [
                          "Hong Kong Innovative STEAM Research Association (HKISRA)"
                        ]
                      },
                      ". ",
                      {
                        "tag": "b",
                        "children": [
                          "Solar Trinity Science Limited"
                        ]
                      },
                      ", a company incorporated in Hong Kong, is the competition's distributor and runs this registration website. Solar Trinity Science Limited is responsible for your personal data: the \"data controller\" under UK and EU data protection law, and the \"data user\" under Hong Kong's Personal Data (Privacy) Ordinance (Cap. 486)."
                    ]
                  },
                  "\n",
                  {
                    "tag": "ul",
                    "children": [
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Organiser:"
                            ]
                          },
                          " Hong Kong Innovative STEAM Research Association (HKISRA) ",
                          {
                            "tag": "span",
                            "children": [
                              "（香港創新科技教育研究聯會）"
                            ]
                          }
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Distributor (data controller):"
                            ]
                          },
                          " Solar Trinity Science Limited ",
                          {
                            "tag": "span",
                            "children": [
                              "（晴曦科學有限公司）"
                            ]
                          },
                          ", a body corporate in Hong Kong"
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Business Registration No.:"
                            ]
                          },
                          " 75772545"
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Privacy contact:"
                            ]
                          },
                          " ",
                          {
                            "tag": "a",
                            "children": [
                              "privacy@iwcup.com"
                            ],
                            "href": "mailto:privacy@iwcup.com"
                          }
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "UK and EU representatives:"
                            ]
                          },
                          " ",
                          {
                            "tag": "span",
                            "children": [
                              "[TO CONFIRM: see \"Standards we follow\"]"
                            ],
                            "className": "tbc"
                          }
                        ]
                      },
                      "\n"
                    ],
                    "className": "doc-facts"
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "The Hong Kong regional competition (the Asia regional round) is run by the ",
                      {
                        "tag": "b",
                        "children": [
                          "Hong Kong Innovative STEAM Research Association"
                        ]
                      },
                      " （香港創新科技教育研究聯會）. See ",
                      {
                        "tag": "a",
                        "children": [
                          "Who we share it with"
                        ],
                        "href": "/iwcup/privacy#share"
                      },
                      "."
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "In this policy, \"we\" and \"us\" mean Solar Trinity Science Limited. We use participants' data only to run the competition. We never use it for any other business, product or service."
                    ]
                  },
                  "\n",
                  {
                    "tag": "h2",
                    "children": [
                      "2. Standards we follow"
                    ],
                    "id": "standards"
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "Our participants live in many countries and many are children, so we follow the strictest of these recognised standards wherever they apply:"
                    ]
                  },
                  "\n",
                  {
                    "tag": "ul",
                    "children": [
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Hong Kong's Personal Data (Privacy) Ordinance"
                            ]
                          },
                          " (Cap. 486) and its six Data Protection Principles: our home law, as a Hong Kong company. Our Personal Information Collection Statement is in ",
                          {
                            "tag": "a",
                            "children": [
                              "its own section below"
                            ],
                            "href": "/iwcup/privacy#pics"
                          },
                          "."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "UK GDPR and the Data Protection Act 2018"
                            ]
                          },
                          ": these apply because we offer the competition to people in the UK and hold the Grand Final there."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "The ICO Age Appropriate Design Code (Children's Code)"
                            ]
                          },
                          ": its 15 standards for online services likely to be used by under-18s. These include putting the best interests of the child first, high-privacy settings by default, collecting the minimum data, and no profiling or nudging of children."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "EU GDPR"
                            ]
                          },
                          ", for participants in the European Union."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "The US Children's Online Privacy Protection Rule (COPPA)"
                            ]
                          },
                          ", as amended in 2025, for children under 13 in the United States. See ",
                          {
                            "tag": "a",
                            "children": [
                              "Participants under 18"
                            ],
                            "href": "/iwcup/privacy#children"
                          },
                          "."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          "The privacy laws of other countries where participants live, where they give more protection."
                        ]
                      },
                      "\n"
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "As we are based outside the UK and the EU, UK GDPR and EU GDPR (Article 27 of each) may require us to appoint a representative in the UK and in the EU, whom you could contact about your data. ",
                      {
                        "tag": "span",
                        "children": [
                          "[TO CONFIRM: legal advice on appointing UK and EU representatives, and their contact details]"
                        ],
                        "className": "tbc"
                      }
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "We have assessed the risks of processing young people's data before opening registration. ",
                      {
                        "tag": "span",
                        "children": [
                          "[TO CONFIRM: complete and keep a Data Protection Impact Assessment (DPIA)]"
                        ],
                        "className": "tbc"
                      }
                    ]
                  },
                  "\n",
                  {
                    "tag": "h2",
                    "children": [
                      "3. What we collect"
                    ],
                    "id": "collect"
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "When a team registers, we collect:"
                    ]
                  },
                  "\n",
                  {
                    "tag": "ul",
                    "children": [
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "School or organisation:"
                            ]
                          },
                          " name (English, and Chinese if given), type, country or territory, city, and the region you choose for the regional round."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Team members"
                            ]
                          },
                          " (1–5 people): full name, Chinese name if given, email address, year group or level, and age on 1 August 2027. We use age to place the entry in an age tier and to know who is under 18. We do not ask for dates of birth."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Contact adult:"
                            ]
                          },
                          " a teacher or parent for every entry, with their role, position or relationship, email address and phone number. A second contact is optional."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Proposal:"
                            ]
                          },
                          " project title, project field, and your answers about the project introduction, hypothesis, solution, method, goals and current progress."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Safety review:"
                            ]
                          },
                          " whether the project involves human participants, animals or hazardous materials."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Preferences and consents:"
                            ]
                          },
                          " preferred language, how you heard about us, whether you want news about future events, and a record of when you accepted this policy."
                        ]
                      },
                      "\n"
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "When an organisation sends a ",
                      {
                        "tag": "a",
                        "children": [
                          "sponsorship enquiry"
                        ],
                        "href": "/iwcup/sponsor"
                      },
                      ", we collect the organisation name, website and country; the contact person's name, job title, work email and phone number if given; the tier of interest and any message; how they heard about us; and their consents."
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "We also process limited technical data needed to run and protect the website. This includes your IP address and browser details, used for security checks, rate limiting (blocking repeated automated submissions) and error logs."
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "We do not ask for dates of birth, home addresses, identity documents or payment card details on the registration form. If a later stage of the competition needs more information (for example parental consent forms, dietary needs for the final, or visa letters), we will tell you what we need and why at that time."
                    ]
                  },
                  "\n",
                  {
                    "tag": "h2",
                    "children": [
                      "4. Entrant accounts"
                    ],
                    "id": "accounts"
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "When you register a team, we create an entrant account for the contact adult named on the registration (a teacher or parent). For the account we collect and store:"
                    ]
                  },
                  "\n",
                  {
                    "tag": "ul",
                    "children": [
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Login email address"
                            ]
                          },
                          " — used to sign in and to send you your login details and competition messages."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Password"
                            ]
                          },
                          " — stored only as a salted cryptographic hash. We never store or can see your actual password. The temporary password we email you at registration should be changed after your first login."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Login and session records"
                            ]
                          },
                          " — sign-in times and session identifiers, used to keep your account secure and to prevent abuse."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Team and project information"
                            ]
                          },
                          " — team name, division, region, team members' names and roles, and your project title, area, abstract and material links, used to run the competition and judging."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Payment records"
                            ]
                          },
                          " — whether your entry fee is recorded as paid, and for each payment recorded for your team: the amount, date, purpose and method (for example cash or bank transfer), and which partner organisation collected it, if any. When online payment is enabled, card payments are processed by our payment provider (Stripe); we do not receive or store your full card number."
                        ]
                      },
                      "\n"
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      {
                        "tag": "b",
                        "children": [
                          "Retention:"
                        ]
                      },
                      " account, team and project records are kept for ",
                      {
                        "tag": "b",
                        "children": [
                          "24 months after the 2027 competition ends"
                        ]
                      },
                      ", after which they are deleted or anonymised, unless we are required to keep them longer for legal or accounting reasons. Login/session records are kept for ",
                      {
                        "tag": "b",
                        "children": [
                          "12 months"
                        ]
                      },
                      "."
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "You may ask us to access, correct or delete your personal data at any time by emailing ",
                      {
                        "tag": "a",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "privacy@iwcup.com"
                            ]
                          }
                        ],
                        "href": "mailto:privacy@iwcup.com"
                      },
                      ". Deleting your account before the competition ends will withdraw your entry."
                    ]
                  },
                  "\n",
                  {
                    "tag": "h2",
                    "children": [
                      "5. Why we use it, and our legal basis"
                    ],
                    "id": "why"
                  },
                  "\n",
                  {
                    "tag": "table",
                    "children": [
                      "\n",
                      {
                        "tag": "thead",
                        "children": [
                          {
                            "tag": "tr",
                            "children": [
                              {
                                "tag": "th",
                                "children": [
                                  "Purpose"
                                ]
                              },
                              {
                                "tag": "th",
                                "children": [
                                  "Legal basis (UK GDPR)"
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      "\n",
                      {
                        "tag": "tbody",
                        "children": [
                          "\n",
                          {
                            "tag": "tr",
                            "children": [
                              {
                                "tag": "td",
                                "children": [
                                  "Registering teams, checking eligibility, organising rounds, judging and the Grand Final"
                                ]
                              },
                              {
                                "tag": "td",
                                "children": [
                                  "Legitimate interests in running the competition, and steps taken at your request before entering into the competition terms"
                                ]
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "tr",
                            "children": [
                              {
                                "tag": "td",
                                "children": [
                                  "Contacting team members and supervisors about the competition"
                                ]
                              },
                              {
                                "tag": "td",
                                "children": [
                                  "Legitimate interests"
                                ]
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "tr",
                            "children": [
                              {
                                "tag": "td",
                                "children": [
                                  "Safety review of projects (human participants, animals, hazardous materials)"
                                ]
                              },
                              {
                                "tag": "td",
                                "children": [
                                  "Legitimate interests in keeping participants safe"
                                ]
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "tr",
                            "children": [
                              {
                                "tag": "td",
                                "children": [
                                  "Replying to sponsorship enquiries and arranging sponsorship"
                                ]
                              },
                              {
                                "tag": "td",
                                "children": [
                                  "Legitimate interests, and steps taken at your request before entering into a sponsorship agreement"
                                ]
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "tr",
                            "children": [
                              {
                                "tag": "td",
                                "children": [
                                  "Protecting the website from spam, fraud and abuse"
                                ]
                              },
                              {
                                "tag": "td",
                                "children": [
                                  "Legitimate interests"
                                ]
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "tr",
                            "children": [
                              {
                                "tag": "td",
                                "children": [
                                  "Sending news about future competitions and events"
                                ]
                              },
                              {
                                "tag": "td",
                                "children": [
                                  "Consent. You can withdraw it at any time."
                                ]
                              }
                            ]
                          },
                          "\n",
                          {
                            "tag": "tr",
                            "children": [
                              {
                                "tag": "td",
                                "children": [
                                  "Keeping records we are required to keep by law"
                                ]
                              },
                              {
                                "tag": "td",
                                "children": [
                                  "Legal obligation"
                                ]
                              }
                            ]
                          },
                          "\n"
                        ]
                      },
                      "\n"
                    ],
                    "className": "doc-table"
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "We do not sell personal data, and we do not use it for automated decisions that have legal or similarly significant effects on you."
                    ]
                  },
                  "\n",
                  {
                    "tag": "h2",
                    "children": [
                      "6. Participants under 18"
                    ],
                    "id": "children"
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "Participants are aged 10 to 25, so many are under 18. Following the Children's Code, we design the registration and competition around the best interests of the child:"
                    ]
                  },
                  "\n",
                  {
                    "tag": "ul",
                    "children": [
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "A responsible adult for every young participant."
                            ]
                          },
                          " Every team names a teacher or parent as its contact. Only an individual entrant aged 18 or over may be their own contact."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Guardian agreement."
                            ]
                          },
                          " When a team includes anyone under 18, the person submitting the form must confirm that a parent, guardian or teacher of each such member knows about the registration and agrees to it."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Children aged 10–13 do not register themselves."
                            ]
                          },
                          " If any member is aged 10–13, the registration must be submitted by the team's teacher or parent, who confirms this on the form. For children under 13 in the United States, this adult provides the consent COPPA requires. Where a school registers a team, the school gives this consent for the educational activity."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Minimum data, high privacy by default."
                            ]
                          },
                          " We ask for age, not date of birth. We collect no location tracking, no photos at registration, and no data we don't need. We never sell children's data, use it for advertising, or profile them."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Signed consent before events."
                            ]
                          },
                          " We ask for signed parental or guardian consent before a member under 18 takes part in judging, or attends a regional round or the Grand Final."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "No marketing to children."
                            ]
                          },
                          " News about future events goes only to the team captain, and only if they opt in."
                        ]
                      },
                      "\n"
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "Our ",
                      {
                        "tag": "a",
                        "children": [
                          "Safeguarding Policy"
                        ],
                        "href": "/iwcup/safeguarding"
                      },
                      " explains how we keep young participants safe at events."
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "Parents and guardians can contact us at any time to see, correct or delete their child's data, or to stop us using it (see ",
                      {
                        "tag": "a",
                        "children": [
                          "Your rights"
                        ],
                        "href": "/iwcup/privacy#rights"
                      },
                      "). If a parent withdraws consent, the child can no longer take part in the competition, and we delete their data."
                    ]
                  },
                  "\n",
                  {
                    "tag": "h2",
                    "children": [
                      "7. Who we share it with"
                    ],
                    "id": "share"
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "We share personal data only when we need to:"
                    ]
                  },
                  "\n",
                  {
                    "tag": "ul",
                    "children": [
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "span",
                            "children": [
                              {
                                "tag": "b",
                                "children": [
                                  "Service providers who host and run the website for us"
                                ]
                              },
                              ", under contracts that require them to protect your data and use it only on our instructions:"
                            ]
                          },
                          "\n",
                          {
                            "tag": "ul",
                            "children": [
                              "\n",
                              {
                                "tag": "li",
                                "children": [
                                  {
                                    "tag": "b",
                                    "children": [
                                      "Cloudflare, Inc."
                                    ]
                                  },
                                  ": website hosting, database storage, security, and Turnstile, the bot check on the registration form."
                                ]
                              },
                              "\n",
                              {
                                "tag": "li",
                                "children": [
                                  {
                                    "tag": "b",
                                    "children": [
                                      "Google LLC"
                                    ]
                                  },
                                  ": Google Fonts. Your browser downloads the site's fonts from Google, which receives your IP address."
                                ]
                              },
                              "\n"
                            ]
                          },
                          "\n"
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Regional hosts."
                            ]
                          },
                          " The Hong Kong Innovative STEAM Research Association runs the Hong Kong regional competition. We share the details of entries in the Asia region with it, only as needed to run that competition. It must protect the data and use it only for that purpose. ",
                          {
                            "tag": "span",
                            "children": [
                              "[TO CONFIRM: written data-sharing agreement with the Association]"
                            ],
                            "className": "tbc"
                          },
                          " Hosts for other regions will be listed here when confirmed."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Partner organisations that sign teams up."
                            ]
                          },
                          " If your team registers through a partner organisation's registration link, or a partner organisation enters your team for you, that organisation can see your team's registration details (including team members' names and the contact adult's details) and the payments recorded for your team. It sees only the teams that came through it, and may use these details only to help with your entry and to collect fees. Our partner organisations are the Hong Kong Innovative STEAM Research Association, Global Young Leaders' Alliance and JAT Hub. ",
                          {
                            "tag": "span",
                            "children": [
                              "[TO CONFIRM: written data-sharing agreements with the partner organisations]"
                            ],
                            "className": "tbc"
                          }
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Judges and competition staff"
                            ]
                          },
                          ", who see your Proposal and the team and project details needed for judging. ",
                          {
                            "tag": "span",
                            "children": [
                              "[TO CONFIRM: whether judges see member names and contact details, or only team and project details]"
                            ],
                            "className": "tbc"
                          }
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Venues and partners for the regional rounds and the Grand Final"
                            ]
                          },
                          ", only the information needed for attendance, safety and visa letters, and only for teams that reach those stages. ",
                          {
                            "tag": "span",
                            "children": [
                              "[TO CONFIRM]"
                            ],
                            "className": "tbc"
                          }
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Authorities"
                            ]
                          },
                          ", if the law requires it."
                        ]
                      },
                      "\n"
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "Team names, school names, project titles and results may be published on this website and in competition materials. We will not publish members' email addresses or phone numbers."
                    ]
                  },
                  "\n",
                  {
                    "tag": "h2",
                    "children": [
                      "8. Where it is stored"
                    ],
                    "id": "transfers"
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "Registration data is stored in a Cloudflare database set to the ",
                      {
                        "tag": "b",
                        "children": [
                          "European Union jurisdiction"
                        ]
                      },
                      ": the database stores and processes data only in EU data centres. The UK recognises the EU as giving an adequate level of data protection, so no extra transfer arrangements are needed for this storage under UK GDPR."
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "To deliver and protect the website, Cloudflare's global network may handle requests (including your IP address) in data centres outside the EU, including the United States. These transfers are covered by Cloudflare's data processing terms, which include Standard Contractual Clauses and the UK International Data Transfer Addendum. Cloudflare also states that it is certified under the EU-US Data Privacy Framework and its UK Extension. Google Fonts are delivered by Google LLC, which may also process your IP address in the United States. ",
                      {
                        "tag": "span",
                        "children": [
                          "[TO CONFIRM: review the current Cloudflare Data Processing Addendum]"
                        ],
                        "className": "tbc"
                      }
                    ]
                  },
                  "\n",
                  {
                    "tag": "h2",
                    "children": [
                      "9. How long we keep it"
                    ],
                    "id": "keep"
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "We keep registration data for 24 months after the 2027 competition ends, then delete or anonymise it. Sponsorship enquiries that do not lead to an agreement are deleted 12 months after the enquiry. We may keep results, team names and project titles longer as a public record of the competition. If you withdraw consent to news emails, we stop sending them straight away. Security logs are kept for a short period only."
                    ]
                  },
                  "\n",
                  {
                    "tag": "h2",
                    "children": [
                      "10. How we protect it"
                    ],
                    "id": "security"
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "The website uses encrypted connections (HTTPS), and registration data is stored in an access-controlled database. Only authorised organisers can see registrations. The registration form is protected against automated abuse by bot checks and rate limits. No system is perfectly secure, but if a breach affects your data, we will act promptly and notify you and the regulator where the law requires."
                    ]
                  },
                  "\n",
                  {
                    "tag": "h2",
                    "children": [
                      "11. Your rights"
                    ],
                    "id": "rights"
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "Depending on where you live, you have the right to:"
                    ]
                  },
                  "\n",
                  {
                    "tag": "ul",
                    "children": [
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "access"
                            ]
                          },
                          " the personal data we hold about you, and get a copy;"
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "correct"
                            ]
                          },
                          " data that is wrong or incomplete;"
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "delete"
                            ]
                          },
                          " your data, or ",
                          {
                            "tag": "b",
                            "children": [
                              "restrict"
                            ]
                          },
                          " how we use it;"
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "object"
                            ]
                          },
                          " to our use of your data based on legitimate interests;"
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "withdraw consent"
                            ]
                          },
                          " to news emails at any time;"
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "data portability"
                            ]
                          },
                          ", where it applies."
                        ]
                      },
                      "\n"
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "To use these rights, email ",
                      {
                        "tag": "a",
                        "children": [
                          "privacy@iwcup.com"
                        ],
                        "href": "mailto:privacy@iwcup.com"
                      },
                      ". We will reply within one month in the UK, or within 40 days for data access and correction requests in Hong Kong. We may need to confirm your identity first."
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "If you are unhappy with how we handle your data, please contact us first. You can also complain to the UK ",
                      {
                        "tag": "a",
                        "children": [
                          "Information Commissioner's Office (ICO)"
                        ],
                        "href": "https://ico.org.uk/make-a-complaint/"
                      },
                      " or Hong Kong's ",
                      {
                        "tag": "a",
                        "children": [
                          "Office of the Privacy Commissioner for Personal Data (PCPD)"
                        ],
                        "href": "https://www.pcpd.org.hk/"
                      },
                      "."
                    ]
                  },
                  "\n",
                  {
                    "tag": "h2",
                    "children": [
                      "12. Cookies"
                    ],
                    "id": "cookies"
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "We use Google Analytics (GA4) to understand how visitors use this site, but only after you accept cookies in the banner at the bottom of the page. Google Analytics sets first-party cookies (_ga) that tell us how many people visit, which pages they view, and whether they are new or returning visitors. It does not show us who you are, and it does not track you across other websites. We do not use advertising cookies. Cloudflare and the Turnstile bot check may use strictly necessary technologies to keep the site secure and to tell people from automated programs. These do not track you across other websites."
                    ]
                  },
                  "\n",
                  {
                    "tag": "h2",
                    "children": [
                      "13. Personal Information Collection Statement (Hong Kong)"
                    ],
                    "id": "pics"
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "This statement is given by Solar Trinity Science Limited, the data user, under Data Protection Principle 1 of the Personal Data (Privacy) Ordinance."
                    ]
                  },
                  "\n",
                  {
                    "tag": "ul",
                    "children": [
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Purposes:"
                            ]
                          },
                          " the data collected on the registration form is used for the purposes in ",
                          {
                            "tag": "a",
                            "children": [
                              "Why we use it, and our legal basis"
                            ],
                            "href": "/iwcup/privacy#why"
                          },
                          "."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Required or optional:"
                            ]
                          },
                          " fields marked as required must be completed for us to process a registration. If they are not provided, we cannot register the team. Fields marked \"optional\" may be left blank."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Who may receive it:"
                            ]
                          },
                          " the classes of people listed in ",
                          {
                            "tag": "a",
                            "children": [
                              "Who we share it with"
                            ],
                            "href": "/iwcup/privacy#share"
                          },
                          "."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Access and correction:"
                            ]
                          },
                          " you may ask to see and correct your personal data by contacting ",
                          {
                            "tag": "a",
                            "children": [
                              "privacy@iwcup.com"
                            ],
                            "href": "mailto:privacy@iwcup.com"
                          },
                          ". We may charge a reasonable fee for a copy where the Ordinance allows it."
                        ]
                      },
                      "\n",
                      {
                        "tag": "li",
                        "children": [
                          {
                            "tag": "b",
                            "children": [
                              "Direct marketing:"
                            ]
                          },
                          " we will use your name and email for news about future events only if you tick the optional box on the form. You can opt out at any time."
                        ]
                      },
                      "\n"
                    ]
                  },
                  "\n",
                  {
                    "tag": "h2",
                    "children": [
                      "14. Changes and contact"
                    ],
                    "id": "changes"
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "We may update this policy. The version date at the top shows when it last changed. If we make significant changes, we will tell registered teams by email. The registration record keeps the policy version you accepted."
                    ]
                  },
                  "\n",
                  {
                    "tag": "p",
                    "children": [
                      "Questions? Contact ",
                      {
                        "tag": "a",
                        "children": [
                          "privacy@iwcup.com"
                        ],
                        "href": "mailto:privacy@iwcup.com"
                      },
                      "."
                    ]
                  },
                  "\n"
                ],
                "className": "doc-body"
              },
              "\n"
            ],
            "className": "wrap"
          },
          "\n"
        ],
        "className": "doc"
      },
      "\n"
    ]
  }
};
