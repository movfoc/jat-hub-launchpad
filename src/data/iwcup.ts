export const competitionRules = { minAge: 10, maxAge: 25, maxTeamSize: 5, proposalDeadline: "2027-02-28T23:59:00Z", grandFinal: "2027-08-24", grandPrize: 5000 } as const;

export const timelineGroups = [
  {
    "label": "REGISTRATION",
    "rows": [
      {
        "label": "Registration & Proposal",
        "events": [
          {
            "title": "Registration & Proposal deadline",
            "date": "28 February 2027",
            "description": "Pay the £35/person registration fee and submit your Project Proposal by this date.",
            "position": 16.52,
            "action": true
          }
        ]
      },
      {
        "label": "Zoom Interviews",
        "events": [
          {
            "title": "Zoom interviews",
            "date": "January 2027 — rolling",
            "description": "Zoom interviews are scheduled on a rolling basis as applications arrive. 8-minute presentation + 2 min Q&A.",
            "position": 3.9,
            "action": false
          },
          {
            "title": "Zoom interviews",
            "date": "February 2027 — rolling",
            "description": "Zoom interviews are scheduled on a rolling basis as applications arrive. 8-minute presentation + 2 min Q&A.",
            "position": 12.65,
            "action": false
          },
          {
            "title": "Zoom interviews",
            "date": "March 2027 — rolling",
            "description": "Zoom interviews are scheduled on a rolling basis as applications arrive. 8-minute presentation + 2 min Q&A.",
            "position": 20.56,
            "action": false
          }
        ]
      },
      {
        "label": "Results",
        "events": [
          {
            "title": "Zoom round results",
            "date": "March 2027 — about 2 weeks after each interview",
            "description": "Teams are notified of their Zoom round result.",
            "position": 22.98,
            "action": false
          }
        ]
      }
    ]
  },
  {
    "label": "DELIVERABLES",
    "rows": [
      {
        "label": "Proposal",
        "events": [
          {
            "title": "Project Proposal due",
            "date": "28 February 2027",
            "description": "Submit your Project Proposal (introduction, method, hypothesis, solution and safety review) with your registration.",
            "position": 16.52,
            "action": true
          }
        ]
      },
      {
        "label": "Interim Report",
        "events": [
          {
            "title": "Interim report due",
            "date": "30 April 2027",
            "description": "Submit your interim report (Introduction, Method, Data, Conclusion). Optional video link earns bonus points.",
            "position": 33.19,
            "action": true
          }
        ]
      },
      {
        "label": "Final Report",
        "events": [
          {
            "title": "Final report due",
            "date": "31 July 2027",
            "description": "Finalists submit their final report.",
            "position": 58.2,
            "action": true
          }
        ]
      }
    ]
  },
  {
    "label": "REGIONAL ROUND",
    "rows": [
      {
        "label": "Regional Presentations",
        "events": [
          {
            "title": "Regional presentations",
            "date": "Sunday 9 May 2027 (provisional)",
            "description": "Present in person at your regional venue (£150/person). Unable to attend? Request a Zoom exemption with your reason.",
            "position": 35.62,
            "action": true
          }
        ]
      },
      {
        "label": "Regional Results",
        "events": [
          {
            "title": "Regional results",
            "date": "After the regional presentations — date to be confirmed",
            "description": "Regional Gold, Silver and Bronze awards announced.",
            "position": 40.19,
            "action": false
          }
        ]
      }
    ]
  },
  {
    "label": "GRAND FINAL",
    "rows": [
      {
        "label": "Grand Final — Cambridge",
        "events": [
          {
            "title": "Grand Final, Cambridge",
            "date": "Tuesday 24 August 2027",
            "description": "12-minute presentation + 2 min Q&A (£360/person).",
            "position": 64.65,
            "action": true
          }
        ]
      },
      {
        "label": "Awards",
        "events": [
          {
            "title": "Awards",
            "date": "24 August 2027",
            "description": "Champion, first runner-up and second runner-up announced at the Grand Final.",
            "position": 64.65,
            "action": false
          }
        ]
      }
    ]
  }
];
