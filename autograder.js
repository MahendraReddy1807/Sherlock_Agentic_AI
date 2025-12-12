/**
 * Sherlock Detective Agent Minithon Autograder
 * Evaluates team submissions for multiple detective cases
 */

class SherlockAutograder {
    constructor(caseId = "missing_mouse") {
        this.caseId = caseId;
        this.correctSolutions = {
            "missing_mouse": {
                culprit: "Manoj",
                confidence: { min: 70, max: 95 },
                requiredEvidence: [
                    "blue wristband",
                    "10:10 AM timing", 
                    "elimination of other suspects",
                    "tech team access"
                ],
                eliminationReasons: {
                    "Ravi": "no blue wristband",
                    "Sonia": "no blue wristband", 
                    "Asha": "timeline conflict"
                }
            },
            "canteen_cashbox_theft": {
                culprit: "Rohan the Helper",
                confidence: { min: 70, max: 95 },
                requiredEvidence: ["witness interview", "cctv footage", "vehicle registration", "interrogation"],
                investigationSteps: [
                    "interview_witness",
                    "review_traffic_cctv", 
                    "check_vehicle_registration",
                    "interrogate_suspect"
                ]
            },
            "library_book_theft": {
                culprit: "Priya the Assistant",
                confidence: { min: 70, max: 95 },
                requiredEvidence: ["witness interview", "cctv footage", "interrogation"],
                investigationSteps: [
                    "interview_witness",
                    "review_traffic_cctv",
                    "interrogate_suspect"
                ]
            }
        };
        
        this.correctSolution = this.correctSolutions[caseId] || this.correctSolutions["missing_mouse"];
        
        this.rubric = {
            accuracy: { points: 30, weight: 0.3 },
            reasoning: { points: 25, weight: 0.25 },
            evidence: { points: 20, weight: 0.2 },
            clarity: { points: 15, weight: 0.15 },
            creativity: { points: 10, weight: 0.1 }
        };
    }

    /**
     * Grade a team submission
     * @param {Object} submission - Team's deduction report
     * @returns {Object} Grading results with scores and feedback
     */
    gradeSubmission(submission) {
        const results = {
            totalScore: 0,
            maxScore: 100,
            breakdown: {},
            feedback: [],
            passed: false
        };

        // Grade accuracy (30 points)
        results.breakdown.accuracy = this.gradeAccuracy(submission);
        
        // Grade reasoning quality (25 points)
        results.breakdown.reasoning = this.gradeReasoning(submission);
        
        // Grade evidence citation (20 points)
        results.breakdown.evidence = this.gradeEvidence(submission);
        
        // Grade clarity & presentation (15 points)
        results.breakdown.clarity = this.gradeClarity(submission);
        
        // Grade creativity (10 points)
        results.breakdown.creativity = this.gradeCreativity(submission);

        // Calculate total score
        results.totalScore = Object.values(results.breakdown)
            .reduce((sum, score) => sum + score, 0);
        
        results.passed = results.totalScore >= 70; // 70% passing threshold
        
        return results;
    }

    gradeAccuracy(submission) {
        let score = 0;
        const maxPoints = this.rubric.accuracy.points;
        
        // Check if correct culprit identified (20 points)
        if (submission.culprit && 
            submission.culprit.toLowerCase() === this.correctSolution.culprit.toLowerCase()) {
            score += 20;
            this.addFeedback("✓ Correct culprit identified");
        } else {
            this.addFeedback("✗ Incorrect culprit - should be Manoj");
        }
        
        // Check confidence score reasonableness (10 points)
        if (submission.confidence >= this.correctSolution.confidence.min && 
            submission.confidence <= this.correctSolution.confidence.max) {
            score += 10;
            this.addFeedback("✓ Reasonable confidence score");
        } else {
            this.addFeedback("✗ Confidence score should be 70-95%");
        }
        
        return Math.min(score, maxPoints);
    }

    gradeReasoning(submission) {
        let score = 0;
        const maxPoints = this.rubric.reasoning.points;
        
        const reasoning = JSON.stringify(submission).toLowerCase();
        
        // Check for timeline analysis (8 points)
        if (reasoning.includes("10:10") && reasoning.includes("10:09")) {
            score += 8;
            this.addFeedback("✓ Timeline analysis present");
        } else {
            this.addFeedback("✗ Missing critical timeline analysis");
        }
        
        // Check for elimination logic (8 points)
        const eliminatedSuspects = ["ravi", "sonia", "asha"];
        const eliminationCount = eliminatedSuspects.filter(suspect => 
            reasoning.includes(suspect)).length;
        
        if (eliminationCount >= 2) {
            score += 8;
            this.addFeedback("✓ Systematic suspect elimination");
        } else {
            this.addFeedback("✗ Insufficient suspect elimination reasoning");
        }
        
        // Check for logical flow (9 points)
        if (reasoning.includes("blue wristband") && reasoning.includes("tech team")) {
            score += 9;
            this.addFeedback("✓ Logical deduction flow");
        } else {
            this.addFeedback("✗ Missing key logical connections");
        }
        
        return Math.min(score, maxPoints);
    }

    gradeEvidence(submission) {
        let score = 0;
        const maxPoints = this.rubric.evidence.points;
        
        const content = JSON.stringify(submission).toLowerCase();
        
        // Check for evidence citations (20 points total)
        const evidenceChecks = [
            { term: "clue", points: 5, desc: "Clue references" },
            { term: "blue wristband", points: 5, desc: "Blue wristband evidence" },
            { term: "tech team", points: 5, desc: "Tech team access" },
            { term: "10:10", points: 5, desc: "Critical timing evidence" }
        ];
        
        evidenceChecks.forEach(check => {
            if (content.includes(check.term)) {
                score += check.points;
                this.addFeedback(`✓ ${check.desc} cited`);
            } else {
                this.addFeedback(`✗ Missing ${check.desc}`);
            }
        });
        
        return Math.min(score, maxPoints);
    }

    gradeClarity(submission) {
        let score = 0;
        const maxPoints = this.rubric.clarity.points;
        
        // Check for structured presentation (15 points)
        const hasStructure = submission.observations || submission.reasoning || 
                           submission.conclusion || submission.evidence;
        
        if (hasStructure) {
            score += 10;
            this.addFeedback("✓ Structured presentation");
        } else {
            this.addFeedback("✗ Lacks clear structure");
        }
        
        // Check for clear conclusion (5 points)
        if (submission.culprit || submission.conclusion) {
            score += 5;
            this.addFeedback("✓ Clear conclusion stated");
        } else {
            this.addFeedback("✗ No clear conclusion");
        }
        
        return Math.min(score, maxPoints);
    }

    gradeCreativity(submission) {
        let score = 0;
        const maxPoints = this.rubric.creativity.points;
        
        const content = JSON.stringify(submission).toLowerCase();
        
        // Check for Sherlock persona (5 points)
        const sherlockTerms = ["deduction", "elementary", "observe", "deduce"];
        if (sherlockTerms.some(term => content.includes(term))) {
            score += 5;
            this.addFeedback("✓ Sherlock persona elements");
        }
        
        // Check for narrative style (5 points)
        if (content.length > 200) { // Substantial narrative
            score += 5;
            this.addFeedback("✓ Detailed narrative");
        }
        
        return Math.min(score, maxPoints);
    }

    addFeedback(message) {
        if (!this.currentFeedback) this.currentFeedback = [];
        this.currentFeedback.push(message);
    }

    /**
     * Generate detailed feedback report
     */
    generateFeedbackReport(results) {
        return {
            score: `${results.totalScore}/100`,
            grade: results.passed ? "PASS" : "FAIL",
            breakdown: results.breakdown,
            feedback: results.feedback,
            recommendations: this.generateRecommendations(results)
        };
    }

    generateRecommendations(results) {
        const recommendations = [];
        
        if (results.breakdown.accuracy < 20) {
            recommendations.push("Focus on systematic elimination of suspects using timeline and physical evidence");
        }
        
        if (results.breakdown.reasoning < 15) {
            recommendations.push("Develop step-by-step logical reasoning with clear cause-and-effect relationships");
        }
        
        if (results.breakdown.evidence < 12) {
            recommendations.push("Cite specific clues to support each deduction and conclusion");
        }
        
        return recommendations;
    }
}

// Example usage and test cases
function runAutograder() {
    const grader = new SherlockAutograder();
    
    // Test with correct solution
    const correctSubmission = {
        culprit: "Manoj",
        confidence: 85,
        observations: ["Blue wristband at 10:10 AM", "Tech team access required"],
        reasoning: "Eliminated Ravi and Sonia (no blue wristband), eliminated Asha (timeline conflict at 10:09 AM)",
        conclusion: "Manoj must have had access to blue wristband",
        evidence: ["Clue 3: Blue wristband", "Clue 4: Tech team only", "Clue 6: Asha timeline"]
    };
    
    const results = grader.gradeSubmission(correctSubmission);
    console.log("Correct Solution Score:", grader.generateFeedbackReport(results));
    
    // Test with incorrect solution
    const incorrectSubmission = {
        culprit: "Asha",
        confidence: 90,
        reasoning: "She had access to the desk"
    };
    
    const incorrectResults = grader.gradeSubmission(incorrectSubmission);
    console.log("Incorrect Solution Score:", grader.generateFeedbackReport(incorrectResults));
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SherlockAutograder;
}

// Run tests if called directly
if (require.main === module) {
    runAutograder();
}