import React, { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Clock,
  DollarSign,
  Workflow,
  CheckCircle,
  Target,
  TrendingUp,
  Users,
  Calculator,
} from "lucide-react";

const ClinicGrowthScorecard = () => {
  const [currentStep, setCurrentStep] = useState("setup");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [contactInfo, setContactInfo] = useState({
    name: "",
    email: "",
    phone: "",
    clinic: "",
  });
  const [clinicData, setClinicData] = useState({
    monthlyPatients: "",
    averageTreatmentValue: "",
    adminHours: "",
    staffCount: "",
  });

  // -------------------- Setup Questions --------------------
  const setupQuestions = [
    {
      id: "monthlyPatients",
      title: "Patient Volume",
      question: "How many patients do you see monthly?",
      icon: Users,
      options: [
        { value: "0-50", label: "0-50 patients", calculation: 25 },
        { value: "50-100", label: "50-100 patients", calculation: 75 },
        { value: "100-200", label: "100-200 patients", calculation: 150 },
        { value: "200-400", label: "200-400 patients", calculation: 300 },
        { value: "400+", label: "400+ patients", calculation: 500 },
      ],
    },
    {
      id: "averageTreatmentValue",
      title: "Treatment Value",
      question: "What's your average treatment value?",
      icon: DollarSign,
      options: [
        { value: "25-75", label: "£25-75", calculation: 50 },
        { value: "75-150", label: "£75-150", calculation: 112 },
        { value: "150-300", label: "£150-300", calculation: 225 },
        { value: "300-500", label: "£300-500", calculation: 400 },
        { value: "500+", label: "£500+", calculation: 650 },
      ],
    },
    {
      id: "adminHours",
      title: "Admin Time",
      question: "How many hours per week do you spend on admin tasks?",
      icon: Clock,
      options: [
        { value: "<5", label: "Less than 5 hours", calculation: 3 },
        { value: "5-10", label: "5-10 hours", calculation: 7.5 },
        { value: "10-20", label: "10-20 hours", calculation: 15 },
        { value: "20-30", label: "20-30 hours", calculation: 25 },
        { value: "30+", label: "30+ hours", calculation: 35 },
      ],
    },
    {
      id: "staffCount",
      title: "Team Size",
      question: "How many staff members do you have?",
      icon: Users,
      options: [
        { value: "1-2", label: "1-2 people (solo/small)", calculation: 1.5 },
        { value: "3-5", label: "3-5 people", calculation: 4 },
        { value: "6-10", label: "6-10 people", calculation: 8 },
        { value: "11-20", label: "11-20 people", calculation: 15 },
        { value: "20+", label: "20+ people", calculation: 25 },
      ],
    },
  ];

  // -------------------- Categories --------------------
  const categories = {
    timeSavers: { name: "Time-Savers", weight: 0.3, icon: Clock, color: "blue" },
    revenueDrivers: { name: "Revenue Drivers", weight: 0.4, icon: DollarSign, color: "green" },
    workflowBoosters: { name: "Workflow Boosters", weight: 0.3, icon: Workflow, color: "purple" },
  };

  // -------------------- Assessment Questions --------------------
  const questions = [
    {
      id: "patient_notes",
      category: "timeSavers",
      title: "Patient Notes Recording",
      question: "How do you record patient notes?",
      options: [
        { value: 0, label: "Manual handwritten notes", score: 0 },
        { value: 1, label: "Digital templates", score: 1 },
        { value: 2, label: "AI voice transcription", score: 2 },
      ],
    },
    {
      id: "paper_forms",
      category: "timeSavers",
      title: "Digital Forms",
      question: "Do you still use paper forms for intake and consent?",
      options: [
        { value: 0, label: "Yes, mostly paper forms", score: 0 },
        { value: 1, label: "Mix of paper and digital", score: 1 },
        { value: 2, label: "Fully digital forms", score: 2 },
      ],
    },
    // 👉 you can paste the rest of your long question list here
  ];

  // -------------------- Handlers --------------------
  const handleSetupAnswer = (questionId, answer) => {
    setClinicData((prev) => ({ ...prev, [questionId]: answer.value }));
  };

  const handleAnswer = (questionId, answer) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const nextSetupStep = () => {
    if (currentQuestionIndex < setupQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setCurrentStep("assessment");
      setCurrentQuestionIndex(0);
    }
  };

  const prevSetupStep = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const nextStep = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setShowResults(true);
    }
  };

  const prevStep = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    } else if (currentStep === "assessment" && currentQuestionIndex === 0) {
      setCurrentStep("setup");
      setCurrentQuestionIndex(setupQuestions.length - 1);
    }
  };

  // -------------------- Setup Phase --------------------
  if (currentStep === "setup") {
    const currentQuestion = setupQuestions[currentQuestionIndex];
    const CurrentIcon = currentQuestion.icon;
    const progress = ((currentQuestionIndex + 1) / setupQuestions.length) * 100;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-xl p-8 max-w-xl w-full">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-bold text-gray-800">Quick Clinic Setup</h1>
              <span className="text-sm text-gray-500">
                {currentQuestionIndex + 1} of {setupQuestions.length}
              </span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
              <div
                className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <CurrentIcon className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                {currentQuestion.title}
              </h2>
              <p className="text-lg text-gray-600">{currentQuestion.question}</p>
              <p className="text-sm text-gray-500 mt-2">
                This helps us personalize your results
              </p>
            </div>
          </div>

          <div className="space-y-3 mb-8">
            {currentQuestion.options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSetupAnswer(currentQuestion.id, option)}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all hover:border-blue-400 hover:bg-blue-50 ${
                  clinicData[currentQuestion.id] === option.value
                    ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-gray-200 bg-white text-gray-700"
                }`}
              >
                <span className="font-medium">{option.label}</span>
              </button>
            ))}
          </div>

          <div className="flex justify-between">
            <button
              onClick={prevSetupStep}
              disabled={currentQuestionIndex === 0}
              className="flex items-center px-6 py-3 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5 mr-1" />
              Previous
            </button>

            <button
              onClick={nextSetupStep}
              disabled={!clinicData[currentQuestion.id]}
              className="flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {currentQuestionIndex === setupQuestions.length - 1
                ? "Start Assessment"
                : "Next"}
              <ChevronRight className="w-5 h-5 ml-1" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // -------------------- Results Phase --------------------
// -------------------- Results Phase --------------------
if (showResults) {
    const calculateCategoryScores = () => {
    const categoryScores = {};
    Object.keys(categories).forEach((categoryKey) => {
        const categoryQuestions = questions.filter((q) => q.category === categoryKey);
        const totalPossible = categoryQuestions.length * 2;

        if (totalPossible === 0) {
        // avoid division by zero
        categoryScores[categoryKey] = {
            score: 0,
            maxScore: 0,
            percentage: 0,
        };
        return;
        }

        const actualScore = categoryQuestions.reduce(
        (sum, q) => sum + (answers[q.id]?.score || 0),
        0
        );

        categoryScores[categoryKey] = {
        score: actualScore,
        maxScore: totalPossible,
        percentage: Math.round((actualScore / totalPossible) * 100),
        };
    });
    return categoryScores;
    };


    const categoryScores = calculateCategoryScores();
    const totalScore = Math.round(
    Object.entries(categoryScores).reduce((sum, [key, cat]) => {
        const weight = categories[key]?.weight || 0;
        return sum + (cat.percentage / 100) * weight * 100;
    }, 0)
    );


  const opportunity = {
    timeSavings: 3000, // mock values for now
    revenueIncrease: 12000,
    efficiencyGains: 5000,
    totalAnnual: 20000,
    hoursSaved: 120,
  };

  // Save results to backend
  const saveResults = async () => {
    try {
      await fetch("http://localhost:5000/api/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clinicData,
          answers,
          categoryScores,
          totalScore,
          opportunity,
        }),
      });
    } catch (err) {
      console.error("Error saving results:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-xl p-8 max-w-4xl w-full">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Results</h2>
        <p className="text-gray-600 mb-8">
          Here’s your clinic’s growth score and opportunities based on your answers.
        </p>

        {/* Total Score */}
        <div className="text-center mb-8">
          <span className="inline-block px-6 py-3 rounded-full bg-blue-100 text-blue-600 text-xl font-bold">
            {totalScore}/100
          </span>
          <p className="mt-2 text-gray-500">Overall Growth Score</p>
        </div>

        {/* Category Breakdown */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {Object.entries(categoryScores).map(([key, data]) => {
            const category = categories[key];
            return (
              <div key={key} className="bg-gray-50 rounded-lg p-6 text-center">
                <div className="flex justify-center mb-2">
                  <category.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-800">{category.name}</h3>
                <p className="text-2xl font-bold text-gray-800">{data.percentage}%</p>
                <p className="text-sm text-gray-500">
                  {data.score}/{data.maxScore}
                </p>
              </div>
            );
          })}
        </div>

        {/* Opportunity Analysis */}
        <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-xl p-6 mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Personalized Opportunity</h3>
          <div className="grid md:grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-orange-600">£{opportunity.timeSavings}</p>
              <p className="text-sm text-gray-600">Time Savings / year</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-orange-600">£{opportunity.revenueIncrease}</p>
              <p className="text-sm text-gray-600">Revenue Increase / year</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-orange-600">£{opportunity.efficiencyGains}</p>
              <p className="text-sm text-gray-600">Efficiency Gains / year</p>
            </div>
          </div>
          <div className="text-center mt-4">
            <p className="text-lg font-bold text-gray-800">
              Total Annual Opportunity: £{opportunity.totalAnnual}
            </p>
            <p className="text-sm text-gray-600">≈ {opportunity.hoursSaved} hours saved / year</p>
          </div>
        </div>

        {/* Save & Restart */}
        <div className="flex justify-center gap-4">
          <button
            onClick={saveResults}
            className="px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg"
          >
            Save Results
          </button>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg"
          >
            Restart
          </button>
        </div>
      </div>
    </div>
  );
}


  // -------------------- Assessment Phase --------------------
  const currentQuestion = questions[currentQuestionIndex];
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-xl p-8 max-w-xl w-full">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          {currentQuestion.title}
        </h2>
        <p className="text-gray-600 mb-6">{currentQuestion.question}</p>

        <div className="space-y-3 mb-6">
          {currentQuestion.options.map((option) => (
            <button
              key={option.value}
              onClick={() => handleAnswer(currentQuestion.id, option)}
              className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                answers[currentQuestion.id]?.value === option.value
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-gray-200 bg-white text-gray-700"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="flex justify-between">
          <button
            onClick={prevStep}
            className="flex items-center px-6 py-3 text-gray-600 hover:text-gray-800"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            Previous
          </button>

          <button
            onClick={nextStep}
            disabled={!answers[currentQuestion.id]}
            className="flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {currentQuestionIndex === questions.length - 1
              ? "See Results"
              : "Next"}
            <ChevronRight className="w-5 h-5 ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClinicGrowthScorecard;
