import { useState } from "react";
import { Link } from "react-router-dom";
import { Award, Brain, CheckCircle, XCircle, ArrowLeft, Trophy, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const Quiz = () => {
  const { user } = useAuth();
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<number[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const questions = [
    {
      id: 1,
      question: "What is the primary characteristic of a phishing attack?",
      options: [
        "It targets network infrastructure",
        "It attempts to trick users into revealing sensitive information",
        "It involves physical access to systems",
        "It only affects mobile devices"
      ],
      correctAnswer: 1,
      explanation: "Phishing attacks use social engineering to deceive users into sharing credentials, financial information, or other sensitive data."
    },
    {
      id: 2,
      question: "Which of the following is the STRONGEST password?",
      options: [
        "Password123",
        "JohnDoe2024",
        "Tr0ub4dor&3",
        "qwerty12345"
      ],
      correctAnswer: 2,
      explanation: "A strong password combines uppercase and lowercase letters, numbers, and special characters in a non-predictable pattern."
    },
    {
      id: 3,
      question: "What does 'Two-Factor Authentication' (2FA) provide?",
      options: [
        "Twice the security features",
        "An additional layer of security beyond passwords",
        "Two different password options",
        "Automatic password reset"
      ],
      correctAnswer: 1,
      explanation: "2FA requires two different forms of verification, typically something you know (password) and something you have (phone or token)."
    },
    {
      id: 4,
      question: "Which action should you take when receiving a suspicious email?",
      options: [
        "Click links to verify if they're safe",
        "Reply asking if the email is legitimate",
        "Report it as phishing and delete it",
        "Forward it to all your contacts as a warning"
      ],
      correctAnswer: 2,
      explanation: "Suspicious emails should be reported to your IT security team and deleted. Never click links or download attachments from untrusted sources."
    },
    {
      id: 5,
      question: "What is social engineering in cybersecurity?",
      options: [
        "Building social media networks",
        "Manipulating people to divulge confidential information",
        "Engineering software for social platforms",
        "Creating secure social connections"
      ],
      correctAnswer: 1,
      explanation: "Social engineering exploits human psychology rather than technical vulnerabilities to gain unauthorized access to systems or information."
    }
  ];

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setCurrentQuestion(0);
    setScore(0);
    setAnsweredQuestions([]);
    setQuizCompleted(false);
    setSelectedAnswer("");
  };

  const handleAnswerSelect = (value: string) => {
    setSelectedAnswer(value);
  };

  const handleNextQuestion = async () => {
    const correct = parseInt(selectedAnswer) === questions[currentQuestion].correctAnswer;
    
    if (correct) {
      setScore(score + 1);
    }
    
    setAnsweredQuestions([...answeredQuestions, parseInt(selectedAnswer)]);
    setSelectedAnswer("");

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const finalScore = correct ? score + 1 : score;
      setQuizCompleted(true);
      
      // Save quiz attempt to database
      try {
        const { error } = await supabase
          .from('quiz_attempts')
          .insert({
            user_id: user?.id,
            quiz_id: 'cybersecurity-basics',
            quiz_name: 'Cybersecurity Awareness Quiz',
            score: finalScore,
            total_questions: questions.length,
            answers: [...answeredQuestions, parseInt(selectedAnswer)],
            passed: (finalScore / questions.length) >= 0.7
          });

        if (error) {
          console.error('Error saving quiz attempt:', error);
          toast.error('Failed to save quiz results');
        } else {
          toast.success('Quiz results saved!');
        }
      } catch (error) {
        console.error('Error saving quiz:', error);
      }
    }
  };

  const getScorePercentage = () => {
    return Math.round((score / questions.length) * 100);
  };

  const getScoreMessage = () => {
    const percentage = getScorePercentage();
    if (percentage >= 90) return "Excellent! You're a cybersecurity expert!";
    if (percentage >= 70) return "Great job! You have strong security awareness!";
    if (percentage >= 50) return "Good effort! Keep learning to improve!";
    return "Keep studying! Review the training modules for better results.";
  };

  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b bg-card/50 backdrop-blur">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-3">
              <Link to="/dashboard">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div className="w-10 h-10 rounded-full bg-cyber-gradient flex items-center justify-center">
                <Award className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Quiz Center</h1>
                <p className="text-sm text-muted-foreground">Test your cybersecurity knowledge</p>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto">
            <Card className="border-2 border-primary/20 animate-slide-in">
              <CardHeader className="text-center">
                <div className="mx-auto w-20 h-20 rounded-full bg-cyber-gradient flex items-center justify-center mb-4">
                  <Brain className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-3xl">Cybersecurity Awareness Quiz</CardTitle>
                <CardDescription className="text-base">
                  Challenge yourself with {questions.length} questions covering key security concepts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-4 rounded-lg bg-muted">
                    <div className="text-2xl font-bold text-primary">{questions.length}</div>
                    <div className="text-sm text-muted-foreground">Questions</div>
                  </div>
                  <div className="p-4 rounded-lg bg-muted">
                    <div className="text-2xl font-bold text-accent">15</div>
                    <div className="text-sm text-muted-foreground">Minutes</div>
                  </div>
                  <div className="p-4 rounded-lg bg-muted">
                    <div className="text-2xl font-bold text-primary">70%</div>
                    <div className="text-sm text-muted-foreground">Pass Mark</div>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Each question has one correct answer</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Detailed explanations provided after completion</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Track your progress and improve your score</span>
                  </div>
                </div>

                <Button 
                  onClick={handleStartQuiz}
                  className="w-full bg-cyber-gradient hover:opacity-90 text-lg py-6"
                >
                  Start Quiz
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  if (quizCompleted) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b bg-card/50 backdrop-blur">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-3">
              <Link to="/dashboard">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div className="w-10 h-10 rounded-full bg-success-gradient flex items-center justify-center">
                <Trophy className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Quiz Results</h1>
                <p className="text-sm text-muted-foreground">Your performance summary</p>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto space-y-6">
            <Card className="border-2 border-primary/20 animate-slide-in">
              <CardHeader className="text-center">
                <div className="mx-auto w-20 h-20 rounded-full bg-cyber-gradient flex items-center justify-center mb-4 animate-pulse-glow">
                  <Trophy className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-3xl">Quiz Completed!</CardTitle>
                <CardDescription className="text-lg">
                  {getScoreMessage()}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-6xl font-bold text-primary mb-2">
                    {getScorePercentage()}%
                  </div>
                  <div className="text-muted-foreground">
                    {score} out of {questions.length} correct
                  </div>
                </div>

                <Progress value={getScorePercentage()} className="h-3" />

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-green-500/10 border-2 border-green-500/20">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="font-semibold">Correct</span>
                    </div>
                    <div className="text-2xl font-bold text-green-600">{score}</div>
                  </div>
                  <div className="p-4 rounded-lg bg-destructive/10 border-2 border-destructive/20">
                    <div className="flex items-center gap-2 mb-2">
                      <XCircle className="w-5 h-5 text-destructive" />
                      <span className="font-semibold">Incorrect</span>
                    </div>
                    <div className="text-2xl font-bold text-destructive">{questions.length - score}</div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button 
                    onClick={handleStartQuiz}
                    className="flex-1 bg-cyber-gradient hover:opacity-90"
                  >
                    Retake Quiz
                  </Button>
                  <Link to="/training" className="flex-1">
                    <Button variant="outline" className="w-full">
                      Review Training
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Question Review */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Question Review</CardTitle>
                <CardDescription>Detailed explanations for each question</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {questions.map((q, idx) => {
                  const userAnswer = answeredQuestions[idx];
                  const isCorrect = userAnswer === q.correctAnswer;
                  
                  return (
                    <div key={q.id} className="p-4 rounded-lg border-2">
                      <div className="flex items-start gap-3 mb-3">
                        {isCorrect ? (
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                        ) : (
                          <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-1" />
                        )}
                        <div className="flex-1">
                          <div className="font-semibold mb-2">Question {idx + 1}</div>
                          <div className="text-sm mb-2">{q.question}</div>
                          <div className="text-sm text-muted-foreground italic">
                            {q.explanation}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cyber-gradient flex items-center justify-center">
              <Target className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">
                  Question {currentQuestion + 1} of {questions.length}
                </span>
                <span className="text-sm text-muted-foreground">
                  {Math.round(progress)}% Complete
                </span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <Card className="border-2 animate-slide-in">
            <CardHeader>
              <CardTitle className="text-2xl">{currentQ.question}</CardTitle>
              <CardDescription>Select the best answer</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <RadioGroup value={selectedAnswer} onValueChange={handleAnswerSelect}>
                <div className="space-y-3">
                  {currentQ.options.map((option, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                        selectedAnswer === idx.toString()
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                      onClick={() => handleAnswerSelect(idx.toString())}
                    >
                      <RadioGroupItem value={idx.toString()} id={`option-${idx}`} />
                      <Label
                        htmlFor={`option-${idx}`}
                        className="flex-1 cursor-pointer"
                      >
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>

              <Button
                onClick={handleNextQuestion}
                disabled={!selectedAnswer}
                className="w-full bg-cyber-gradient hover:opacity-90"
              >
                {currentQuestion < questions.length - 1 ? "Next Question" : "Finish Quiz"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
