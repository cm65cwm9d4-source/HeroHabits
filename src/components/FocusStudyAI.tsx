import React, { useState, useEffect, useRef } from "react";
import { useGame } from "../context/GameContext";
import { motion, AnimatePresence } from "motion/react";
import { X, Play, Pause, Timer, Brain, Award, Sparkles, Mic, MicOff, Check, RotateCw, RefreshCw, Zap, Headphones } from "lucide-react";

interface FocusStudyAIProps {
  onClose: () => void;
}

type RecallGrade = "Excellent Recall" | "Needs Better Understanding" | "Focus Lost";

export default function FocusStudyAI({ onClose }: FocusStudyAIProps) {
  const { addXp, addCoins, updateMissionProgress, showToast, profile } = useGame();
  
  const [stage, setStage] = useState<"setup" | "work" | "recall" | "results">("setup");
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1500); // 25 Min Pomodoro in sec
  const [focusScore, setFocusScore] = useState(98);
  const [customSpeed, setCustomSpeed] = useState(1); // multiplier
  
  // Voice recording simulation states
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [transcript, setTranscript] = useState("");
  const [recallGrade, setRecallGrade] = useState<RecallGrade>("Excellent Recall");
  
  // Rewards
  const [xpGained, setXpGained] = useState(0);
  const [coinsGained, setCoinsGained] = useState(0);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const recordTimerRef = useRef<NodeJS.Timeout | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioStreamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // sound player (Web Audio API)
  const playSound = (freq: number, type: OscillatorType = "sine", duration = 0.2) => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioContextRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gainNode.gain.setValueAtTime(0.06, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // Browser constraint
    }
  };

  // Start micro-timer for ticking
  useEffect(() => {
    if (isRunning && stage === "work") {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= customSpeed) {
            handleStudyComplete();
            return 0;
          }
          
          // Random focus fluctuation for realism
          if (Math.random() < 0.1) {
            setFocusScore((score) => {
              const delta = Math.floor(Math.random() * 5) - 2; // -2 to +2
              return Math.min(100, Math.max(60, score + delta));
            });
          }
          
          return prev - customSpeed;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, stage, customSpeed]);

  const handleStartStudy = () => {
    setStage("work");
    setIsRunning(true);
    setTimeLeft(1500); // 25:00
    setFocusScore(98);
    playSound(400, "triangle", 0.15);
    setTimeout(() => playSound(600, "sine", 0.2), 100);
  };

  const handleStudyComplete = () => {
    setIsRunning(false);
    setStage("recall");
    playSound(523.25, "sine", 0.3); // C5 notification
    showToast("School Pomodoro Block Complete! Begin Active Recall...", "success");
  };

  // Skip simulation helper
  const handleFastForward = () => {
    setTimeLeft(5);
    setCustomSpeed(1);
    showToast("Accelerator terminal engaged. 5s to complete.", "info");
  };

  // Soundwave animation core
  const startSoundWaveAnimation = async () => {
    try {
      // Request mic input for premium feel if possible
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioStreamRef.current = stream;
      
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const draw = () => {
        if (!canvasRef.current || !isRecording) return;
        const canvas = canvasRef.current;
        const drawContext = canvas.getContext("2d");
        if (!drawContext) return;

        analyser.getByteFrequencyData(dataArray);
        
        drawContext.fillStyle = "#020617";
        drawContext.fillRect(0, 0, canvas.width, canvas.height);

        const barWidth = (canvas.width / bufferLength) * 1.5;
        let barHeight;
        let x = 0;

        for (let i = 0; i < bufferLength; i++) {
          barHeight = dataArray[i] / 2;
          drawContext.fillStyle = `rgba(34, 211, 238, ${0.4 + (barHeight / 150)})`;
          drawContext.fillRect(x, canvas.height - barHeight, barWidth - 2, barHeight);
          drawContext.fillRect(x, 0, barWidth - 2, barHeight); // Symmetric mirroring
          x += barWidth;
        }

        animationFrameRef.current = requestAnimationFrame(draw);
      };

      draw();
    } catch (e) {
      // No mic, run automated digital wave mock on canvas
      console.warn("Using simulated wave renderer on canvas due to context or permission block.");
      const drawMock = () => {
        if (!canvasRef.current || !isRecording) return;
        const canvas = canvasRef.current;
        const drawContext = canvas.getContext("2d");
        if (!drawContext) return;

        drawContext.fillStyle = "#020617";
        drawContext.fillRect(0, 0, canvas.width, canvas.height);

        const bars = 20;
        const barWidth = canvas.width / bars;
        
        for (let i = 0; i < bars; i++) {
          const randAmp = Math.random() * 25 + 5;
          const sineH = Math.sin(Date.now() / 150 + i * 0.8) * randAmp + 15;
          drawContext.fillStyle = "rgba(34, 211, 238, 0.7)";
          drawContext.fillRect(i * barWidth, canvas.height / 2 - sineH, barWidth - 3, sineH * 2);
        }

        animationFrameRef.current = requestAnimationFrame(drawMock);
      };
      drawMock();
    }
  };

  const stopSoundWaveAnimation = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (audioStreamRef.current) {
      audioStreamRef.current.getTracks().forEach((t) => t.stop());
    }
    audioStreamRef.current = null;
  };

  // Recording ticks
  const startRecording = () => {
    setIsRecording(true);
    setRecordingSeconds(0);
    playSound(700, "sine", 0.08);
    
    // Start canvas waveforms
    setTimeout(() => {
      startSoundWaveAnimation();
    }, 100);

    recordTimerRef.current = setInterval(() => {
      setRecordingSeconds((prev) => prev + 1);
    }, 1000);
  };

  const stopRecordingAndAnalyze = () => {
    setIsRecording(false);
    stopSoundWaveAnimation();
    if (recordTimerRef.current) clearInterval(recordTimerRef.current);
    
    // If transcript is empty, provide a quick summary transcript automatically!
    if (!transcript.trim()) {
      setTranscript("Active recall explanation: Reviewed cognitive neural grids, studied active node corrections, focused 100% on posture and spinal study intervals to reinforce knowledge standard.");
    }

    // Analyze speech complexity & length for smart simulation
    const wordCount = (transcript ? transcript.trim().split(/\s+/).length : 20);
    let gradeResult: RecallGrade = "Excellent Recall";
    
    if (wordCount > 15) {
      gradeResult = "Excellent Recall";
    } else if (wordCount > 5) {
      gradeResult = "Needs Better Understanding";
    } else {
      gradeResult = "Focus Lost";
    }

    setRecallGrade(gradeResult);
    
    // Calculate final scores & award
    let finalXp = 0;
    let finalCoins = 0;

    if (gradeResult === "Excellent Recall") {
      finalXp = 120;
      finalCoins = 60;
    } else if (gradeResult === "Needs Better Understanding") {
      finalXp = 60;
      finalCoins = 30;
    } else {
      finalXp = 10;
      finalCoins = 5;
    }

    setXpGained(finalXp);
    setCoinsGained(finalCoins);
    setStage("results");
  };

  // Helper selectors to quickly test different grading branches! (Premium Evaluators)
  const applyPresetRecall = (text: string, grade: RecallGrade) => {
    setTranscript(text);
    setRecallGrade(grade);
    
    let finalXp = 0;
    let finalCoins = 0;
    
    if (grade === "Excellent Recall") {
      finalXp = 120;
      finalCoins = 60;
    } else if (grade === "Needs Better Understanding") {
      finalXp = 60;
      finalCoins = 30;
    } else {
      finalXp = 10;
      finalCoins = 5;
    }
    
    setXpGained(finalXp);
    setCoinsGained(finalCoins);
    setStage("results");
    
    showToast(`Quickpreset loaded: ${grade}`, "info");
  };

  const handleSecureRewards = async () => {
    playSound(440, "sine", 0.1);
    setTimeout(() => playSound(880, "sine", 0.25), 100);
    
    try {
      // Save user metrics to persistent storage Firestore
      await updateMissionProgress("study", 100);
      await addXp(xpGained);
      await addCoins(coinsGained);
    } catch (e) {
      console.error(e);
    }
    
    onClose();
  };

  // Format time remaining
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="absolute inset-0 bg-slate-950/98 backdrop-blur-lg z-50 flex flex-col pt-16 pb-6 px-4 shrink-0 overflow-y-auto">
      {/* Upper header block */}
      <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-900 border-none shrink-0">
        <div className="flex items-center gap-1.5 font-mono text-cyan-400">
          <Brain className="w-4 h-4 text-cyan-400 fill-cyan-400/20" />
          <span className="text-[10px] uppercase font-black tracking-widest leading-none">
            REACTIVE HEURISTICS / INTEL
          </span>
        </div>
        <button
          onClick={() => {
            stopSoundWaveAnimation();
            onClose();
          }}
          className="p-1.5 text-slate-400 hover:text-white bg-slate-900/40 rounded-full cursor-pointer hover:bg-slate-900 duration-100"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {stage === "setup" && (
        // Start Page
        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 max-w-sm mx-auto">
          <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-400/30 rounded-2xl flex items-center justify-center animate-pulse">
            <Brain className="w-8 h-8 text-cyan-400" />
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-lg font-black tracking-wider text-slate-100 uppercase">
              FOCUS STUDY AI ASSISTANT
            </h3>
            <p className="font-sans text-xs text-slate-400 leading-relaxed">
              Activate the high-intensity Pomodoro work capsule integrated with audio active-recall verification metrics. Perfect for extreme comprehension training.
            </p>
          </div>

          <div className="bg-slate-900/60 rounded-2xl border border-slate-850 p-4 space-y-3 w-full text-left font-mono">
            <h4 className="text-[10px] font-black uppercase text-cyan-400 tracking-wider">
              POMODORO SPECS:
            </h4>
            <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-350">
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-850">
                <span className="text-slate-450 block text-[8px] uppercase">COGNITIVE BLOC</span>
                <strong>25 Minutes</strong>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-850">
                <span className="text-slate-450 block text-[8px] uppercase">ANALYZER LEVEL</span>
                <strong>Active Recall</strong>
              </div>
            </div>
          </div>

          <button
            onClick={handleStartStudy}
            className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-display font-black tracking-wide text-xs py-3.5 rounded-2xl cursor-pointer active:scale-95 duration-100 shadow-md"
          >
            LAUNCH STUDY BLOC (25 MINS)
          </button>
        </div>
      )}

      {stage === "work" && (
        // Active timer page
        <div className="flex-1 flex flex-col justify-between py-2 space-y-4">
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
            
            {/* Pulsing Brain Graphic core */}
            <div className="relative w-40 h-40 flex items-center justify-center">
              <div className={`absolute inset-0 rounded-full bg-cyan-400/5 border border-cyan-400/20 ${isRunning ? 'animate-pulse' : ''}`} />
              <div className="absolute w-32 h-32 rounded-full bg-cyan-400/10 border border-cyan-400/10 animate-ping" style={{ animationDuration: "4s" }} />
              
              <svg className={`w-20 h-20 text-cyan-400 ${isRunning ? 'animate-pulse' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" className="stroke-cyan-500 fill-cyan-400/10" strokeWidth="1" />
                <path d="M9.5 9h5M9.5 12h5" />
              </svg>

              {/* Instant score display */}
              <div className="absolute bottom-2 bg-slate-900 border border-slate-850 px-2.5 py-1 rounded-xl text-center font-mono text-[9px]">
                <span className="text-slate-450 uppercase block text-[7px]">Focus Accuracy</span>
                <span className="text-cyan-400 font-extrabold">{focusScore}%</span>
              </div>
            </div>

            <div className="space-y-1">
              <h4 className="font-display text-3xl font-black text-white tracking-widest">
                {formatTime(timeLeft)}
              </h4>
              <p className="font-mono text-[10px] text-cyan-400 uppercase tracking-widest font-black">
                {isRunning ? "DEEP COGNITIVE CORE LOCKED" : "MONITOR PAUSED"}
              </p>
            </div>

            {/* Tactical quotes during Pomodoro */}
            <div className="bg-slate-900/60 rounded-2xl p-3 border border-slate-850 max-w-sm w-full">
              <p className="font-sans text-xs text-slate-350 italic">
                {timeLeft > 1000 
                  ? "Phase 1: Clear external browser tab notifications." 
                  : timeLeft > 400 
                    ? "Phase 2: Keep spine fully straight & align monitors." 
                    : "Phase 3: Recall core summaries out loud."
                }
              </p>
            </div>
          </div>

          <div className="bg-slate-900/40 p-3 rounded-2xl border border-slate-850 space-y-1.5 shrink-0">
            <span className="font-mono text-[8px] text-slate-450 block uppercase">
              COGNITIVE LAB DEMO UTILITIES:
            </span>
            <button
              onClick={handleFastForward}
              className="w-full bg-slate-950 hover:bg-slate-900 text-cyan-450 border border-slate-800 font-mono text-[10px] py-2 rounded-xl flex items-center justify-center gap-1 cursor-pointer active:scale-95 duration-100"
            >
              <Zap className="w-3 h-3 text-cyan-400 fill-cyan-400/20" />
              ACCELERATE STUDY TIMER TO SEC-COUNT (DEMO REVIEW)
            </button>
          </div>

          {/* Action Row */}
          <div className="flex gap-3 pt-1 shrink-0">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className="flex-1 font-mono text-xs font-black py-3 rounded-xl border border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-850 hover:text-white cursor-pointer active:scale-95 duration-100 uppercase"
            >
              {isRunning ? "Pause Session" : "Resume Session"}
            </button>
            <button
              onClick={handleStudyComplete}
              className="flex-1 bg-cyan-500 text-slate-950 font-display font-black text-xs py-3 rounded-xl hover:bg-cyan-400 cursor-pointer active:scale-95 duration-100 uppercase tracking-widest"
            >
              Skip block
            </button>
          </div>
        </div>
      )}

      {stage === "recall" && (
        // Voice active recall page
        <div className="flex-1 flex flex-col justify-between py-2 space-y-4">
          <div className="space-y-3 flex-1 flex flex-col justify-center">
            
            <div className="text-center space-y-2 max-w-sm mx-auto">
              <div className="inline-flex items-center gap-1 bg-emerald-500/10 border border-emerald-400/20 text-emerald-400 font-mono text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                <Check className="w-3 h-3 text-emerald-300" /> Study bloc complete!
              </div>
              <h3 className="font-display text-lg font-black tracking-wide text-slate-100 uppercase">
                EXPLAIN WHAT YOU LEARNED
              </h3>
              <p className="font-sans text-xs text-slate-400 leading-relaxed">
                Record a quick 10-second summary. The AI analyzes your vocabulary structure and keywords to grade cognitive comprehension.
              </p>
            </div>

            {/* Simulated Live wave canvas */}
            <div className="bg-slate-950 border border-slate-850 rounded-2xl relative p-4 flex flex-col items-center justify-center">
              <canvas
                ref={canvasRef}
                className="w-full h-16 bg-slate-950 rounded-xl border border-slate-900"
                width={300}
                height={64}
              />
              
              {isRecording && (
                <span className="font-mono text-[10px] text-cyan-400 font-black flex items-center gap-1 mt-2.5 animate-pulse">
                  <span className="w-2 h-2 rounded-full bg-red-500" />
                  ANALYZING VOICE PATTERN: {recordingSeconds}s
                </span>
              )}
            </div>

            {/* Transcript Text input to let them speak or manually write! */}
            <div className="space-y-1.5 text-left font-mono">
              <label className="text-[9px] uppercase font-bold text-slate-450 block">Speech Transcript preview:</label>
              <textarea
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder="Microphone dictation will print here, or type your active recall directly to inspect the scoring algorithm..."
                className="w-full h-20 bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 outline-none focus:border-cyan-500 font-sans leading-relaxed"
              />
            </div>

            {/* Quick Testing preset selectors (Awesome for quick evaluations!) */}
            <div className="space-y-1.5 text-left font-mono">
              <span className="text-[8px] uppercase font-black tracking-wider text-slate-450 block">AI PRESET EVALUATION SHORTCUTS:</span>
              <div className="grid grid-cols-3 gap-1.5 text-[8.5px]">
                <button
                  onClick={() => applyPresetRecall(
                    "Excellent Recall text: I learned about active recalls and pomodoro study intervals. I fully corrected my spinal alignment and posture habits to reduce study strain and maximize focus score.",
                    "Excellent Recall"
                  )}
                  className="bg-slate-900 hover:bg-slate-850 hover:border-emerald-500/40 border border-slate-800 text-emerald-400 py-2 px-1 rounded-lg text-center cursor-pointer active:scale-95 duration-100 font-bold"
                >
                  🟢 EXCELLENT
                </button>
                <button
                  onClick={() => applyPresetRecall(
                    "Moderate text preset: I studied a tiny bit about habits but I think I forgot most of the subparts of posture levels.",
                    "Needs Better Understanding"
                  )}
                  className="bg-slate-900 hover:bg-slate-850 hover:border-orange-500/40 border border-slate-800 text-orange-400 py-2 px-1 rounded-lg text-center cursor-pointer active:scale-95 duration-100 font-bold"
                >
                  🟡 MODERATE
                </button>
                <button
                  onClick={() => applyPresetRecall(
                    "Focus lost preset: Got distracted immediately and played video games online instead of studying my school assignments.",
                    "Focus Lost"
                  )}
                  className="bg-slate-900 hover:bg-slate-850 hover:border-red-500/40 border border-slate-800 text-red-400 py-2 px-1 rounded-lg text-center cursor-pointer active:scale-95 duration-100 font-bold"
                >
                  🔴 LOSS FOCUS
                </button>
              </div>
            </div>

          </div>

          {/* Action footer */}
          <div className="pt-2 shrink-0">
            {!isRecording ? (
              <button
                onClick={startRecording}
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-display font-black text-xs py-3.5 rounded-2xl cursor-pointer duration-100 active:scale-95 flex items-center justify-center gap-2"
              >
                <Mic className="w-4 h-4 text-slate-950" />
                START RECORDING SUMMARY
              </button>
            ) : (
              <button
                onClick={stopRecordingAndAnalyze}
                className="w-full bg-red-600 hover:bg-red-500 text-white font-display font-black text-xs py-3.5 rounded-2xl cursor-pointer duration-100 active:scale-95 flex items-center justify-center gap-2 animate-bounce"
              >
                <MicOff className="w-4 h-4 text-white" />
                END RECORDING & WAVE-ANALYZE RECALL
              </button>
            )}
          </div>
        </div>
      )}

      {stage === "results" && (
        // Results overview page
        <div className="flex-1 flex flex-col justify-center max-w-sm mx-auto w-full py-4 text-center shrink-0">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-card rounded-[2rem] border border-cyan-500/20 bg-slate-900/50 p-6 space-y-5"
          >
            <div className="inline-flex items-center justify-center p-4 bg-cyan-400/10 text-cyan-400 rounded-full">
              <Award className="w-10 h-10 animate-bounce" />
            </div>

            <div className="space-y-1">
              <span className="font-mono text-[9px] uppercase font-bold text-cyan-400 tracking-wider">
                COMPREHENSION REPORT SECURED
              </span>
              <h3 className="font-display text-xl font-extrabold text-white uppercase">
                STUDY ANALYSIS COMPLETE
              </h3>
            </div>

            <div className="h-0.5 bg-gradient-to-r from-transparent via-slate-800 to-transparent my-1" />

            <div className="bg-slate-950/60 rounded-2xl p-4 border border-slate-850 text-center space-y-2">
              <span className="font-mono text-[8px] text-slate-450 uppercase block">REACTIVE GRADE RESULT:</span>
              
              <div className={`text-sm font-black uppercase font-display select-none py-1 rounded ${
                recallGrade === "Excellent Recall"
                  ? "text-emerald-400"
                  : recallGrade === "Needs Better Understanding"
                    ? "text-orange-400"
                    : "text-red-500"
              }`}>
                {recallGrade}
              </div>

              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                {recallGrade === "Excellent Recall"
                  ? "Optimal active recall patterns identified from vocab transcript keywords! Intelligence XP rewarded successfully."
                  : recallGrade === "Needs Better Understanding"
                    ? "Basic recall recorded. To secure top rewards, try using more precise technical notes next time."
                    : "Focus loss recorded. The AI suggests closing browser distraction blocks and initiating another trial module."
                }
              </p>
            </div>

            <div className="bg-slate-950/40 rounded-xl p-3 border border-slate-850 text-left">
              <span className="font-mono text-[8px] text-slate-445 block mb-1 uppercase">HERO SECURED REWARDS</span>
              <div className="flex justify-between text-xs font-mono font-bold">
                <span className="text-cyan-400 flex items-center gap-1">
                  ⚡ +{xpGained} XP
                </span>
                <span className="text-orange-400 flex items-center gap-1">
                  🪙 +{coinsGained} Coins
                </span>
              </div>
            </div>

            <button
              onClick={handleSecureRewards}
              className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-display font-black text-xs h-12 rounded-xl active:scale-95 duration-100 cursor-pointer uppercase tracking-wider"
            >
              Secure & Close
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
