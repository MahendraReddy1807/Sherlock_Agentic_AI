# 🕵️ Sherlock Detective Agent Minithon

A complete 30-minute minithon challenge where teams build AI detective agents to solve mystery cases through logical reasoning and evidence analysis.

## 🎯 Challenge Overview

**Duration:** 30 minutes  
**Goal:** Build a reasoning-based AI agent that analyzes clues and deduces the culprit  
**Theme:** "The Missing Mouse in the Auditorium" + 12 additional cases  

### What Teams Must Build
- Clue ingestion and analysis system
- Timeline reconstruction logic  
- Suspect elimination reasoning
- Evidence-based conclusions
- Sherlock Holmes-style deduction reports

## 📁 Package Contents

### Core Files
- **`solutions.py`** - Complete Python solution demonstrating detective analysis
- **`autograder.js`** - Automated grading system for team submissions
- **`prediction.json`** - Submission format guide and grading criteria
- **`solution.json`** - Official answer key for judges
- **`reported_cases.json`** - Database of 13 detective cases

### Example Files  
- **`team_submission_example.json`** - Perfect submission format example
- **`test_cases.py`** - Test script for specific case solutions

## 🚀 Quick Start

### For Organizers

1. **Run the solution demo:**
   ```bash
   python solutions.py
   ```

2. **List all available cases:**
   ```bash
   python solutions.py --list
   ```

3. **Test specific case solutions:**
   ```bash
   python test_cases.py
   ```

4. **Grade team submissions:**
   ```javascript
   node autograder.js
   ```

### For Teams

Teams need to create a JSON submission with:
```json
{
  "culprit": "Name of suspect",
  "confidence": 85,
  "observations": ["Key observations..."],
  "reasoning": "Step-by-step logic...",
  "conclusion": "Final deduction...",
  "evidence": ["Clue references..."]
}
```

## 🔍 Featured Cases

### Primary Case: "The Missing Mouse"
**Scenario:** Computer mouse disappears from auditorium during college event  
**Suspects:** Ravi (volunteer), Asha (tech assistant), Manoj (student), Sonia (organizer)  
**Solution:** Manoj (85% confidence)  

### Additional Cases (13 total)
- Canteen cashbox theft → **Rohan the Helper**
- Library book theft → **Priya the Assistant**  
- Temple idol theft, saree shop burglary, cricket bat theft, and more...

## 📊 Grading System

**Total: 100 points**
- **Accuracy (30pts):** Correct culprit + reasonable confidence
- **Reasoning (25pts):** Timeline analysis + elimination logic  
- **Evidence (20pts):** Proper clue citations
- **Clarity (15pts):** Structured presentation
- **Creativity (10pts):** Sherlock persona elements

**Passing threshold:** 70/100

## 🎮 Usage Examples

### Random Case Analysis
```bash
$ python solutions.py
🎲 RANDOMLY SELECTED CASE: lab_microscope_theft
📝 Description: A high-end microscope disappears from Lab 203 after hours.
🔍 Initial Clue: Security email shows an after-hours door swipe at 22:12.
```

### Specific Case Testing
```bash
$ python test_cases.py
🔍 Testing Canteen Cashbox Theft:
Step 1: Interview Witness (Kirti)
Step 2: Review Traffic CCTV (Lot B, 10:00-10:10)
Step 3: Check Vehicle Registration (GJ01 AB 1234)  
Step 4: Interrogate Suspect (Rohan the Helper)
🎯 CASE SOLVED! Culprit: Rohan the Helper
```

## 🏆 Success Metrics

Teams should demonstrate:
- ✅ Systematic suspect elimination
- ✅ Timeline-based reasoning
- ✅ Physical evidence analysis
- ✅ Clear deduction chains
- ✅ Proper confidence scoring

## 🔧 Technical Requirements

- **Python 3.7+** for solution runner
- **Node.js** for autograder (optional)
- **JSON** for team submissions
- No external dependencies required

## 📋 Judge Instructions

1. **Load answer key:** Check `solution.json` and `prediction.json`
2. **Review submissions:** Use grading criteria in `prediction.json`
3. **Auto-grade:** Run `autograder.js` for consistent scoring
4. **Manual review:** Verify reasoning quality and creativity

## 🎭 Sherlock Persona Prompt

*"You are Sherlock, an AI Detective Agent. Analyze clues systematically. Extract facts, establish timelines, compare testimonies, identify contradictions. Eliminate suspects logically. Arrive at evidence-supported conclusions. Never guess. Never add information not in the clues."*

## 🚨 Common Mistakes

- **Wrong culprit:** Missing timeline analysis (Asha left at 10:09, seen at 10:10)
- **No evidence:** Conclusions without clue citations  
- **Poor elimination:** Not explaining why suspects were ruled out
- **Bad confidence:** Unrealistic scores (>95% or <70%)

## 📈 Extensions

- Add medium/hard difficulty cases
- Include red herring clues
- Multi-step investigation workflows
- Team collaboration features
- Real-time leaderboards

## 🤝 Contributing

To add new cases:
1. Add case to `reported_cases.json`
2. Create solution in `solutions.py` 
3. Update `autograder.js` grading logic
4. Test with `test_cases.py`

---

**Ready to solve mysteries? Elementary, my dear Watson! 🔍**