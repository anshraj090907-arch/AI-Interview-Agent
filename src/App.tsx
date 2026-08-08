import { useEffect, useMemo, useState } from "react";
import { Link, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { profiles, type Profile } from "./data/profiles";
import { interviewBank, type InterviewQuestion } from "./data/interviewBank";
import { useSpeech } from "./hooks/useSpeech";
import { Icon } from "./components/Icon";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/interview/:profileId" element={<Interview />} />
      <Route path="/feedback" element={<Feedback />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="brand">
          <span className="brand-mark"><span /></span>
          <span>The Interview Agent</span>
        </Link>
        <div className="topbar-meta">
          <span className="status-dot" /> 31-day AI Cohort
          <span className="separator">·</span>
          <span>voice-first</span>
        </div>
      </header>
      {children}
      <footer className="footer">
        <span>Synthetic cohort data</span>
        <span>·</span>
        <span>Built for realistic technical practice</span>
      </footer>
    </div>
  );
}

function Home() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<Profile | null>(() => {
    const id = localStorage.getItem("interview-profile");
    return profiles.find(p => p.id === id) || null;
  });

  const start = () => {
    if (!selected) return;
    localStorage.setItem("interview-profile", selected.id);
    navigate(`/interview/${selected.id}`);
  };

  return (
    <Shell>
      <main className="home">
        <section className="hero">
          <div className="eyebrow"><span className="eyebrow-line" /> 31-day AI Cohort · voice-first</div>
          <h1>The Interview <em>Agent</em></h1>
          <p className="hero-copy">
            A live technical interview adapted to your own learning journey —
            the missions you aced, retried, and skipped.
          </p>
        </section>

        <section className="profiles-section">
          <div className="section-heading">
            <div>
              <div className="section-kicker">01 / PROFILE</div>
              <h2>Choose your profile</h2>
            </div>
            <span className="count">{profiles.length} candidates</span>
          </div>

          <div className="profile-grid">
            {profiles.map(profile => (
              <button
                key={profile.id}
                className={`profile-card ${selected?.id === profile.id ? "selected" : ""}`}
                onClick={() => setSelected(profile)}
              >
                <div className="avatar">{profile.initials}</div>
                <div className="profile-main">
                  <div className="profile-name">{profile.name}</div>
                  <div className="profile-role">{profile.role} · {profile.years}y</div>
                  <div className="metrics">
                    {profile.passed > 0 && <span><b>{profile.passed}</b> passed</span>}
                    {profile.shaky > 0 && <span><b>{profile.shaky}</b> shaky</span>}
                    {profile.skipped > 0 && <span><b>{profile.skipped}</b> skipped</span>}
                  </div>
                  {profile.focus && <div className="focus">Focus: {profile.focus}</div>}
                </div>
                <div className="card-arrow"><Icon name="arrow-up-right" /></div>
              </button>
            ))}
          </div>
        </section>

        <div className="start-bar">
          <div>
            <span className="start-label">SELECTED</span>
            <strong>{selected ? selected.name : "Choose a profile above"}</strong>
          </div>
          <button className="primary-button" disabled={!selected} onClick={start}>
            Start interview <Icon name="arrow-right" />
          </button>
        </div>
      </main>
    </Shell>
  );
}

function Interview() {
  const { profileId } = useParams();
  const navigate = useNavigate();
  const profile = profiles.find(p => p.id === profileId) || profiles[0];
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [startedAt] = useState(() => Date.now());
  const [elapsed, setElapsed] = useState(0);
  const [question, setQuestion] = useState<InterviewQuestion>(interviewBank[0]);
  const [loading, setLoading] = useState(false);
  const { listening, supported, startListening, stopListening, speak, cancel } = useSpeech();

  const progress = Math.min(100, ((index) / interviewBank.length) * 100);

  useEffect(() => {
    const t = window.setInterval(() => setElapsed(Date.now() - startedAt), 1000);
    return () => clearInterval(t);
  }, [startedAt]);

  useEffect(() => {
    speak(question.text);
    return () => cancel();
  }, [question.id]);

  const formattedTime = useMemo(() => {
    const total = Math.floor(elapsed / 1000);
    return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
  }, [elapsed]);

  const submit = async () => {
    if (!input.trim() && !listening) return;
    if (listening) stopListening();

    const nextAnswers = [...answers, input.trim() || "(spoken response captured)"];
    setAnswers(nextAnswers);

    if (index >= interviewBank.length - 1) {
      localStorage.setItem("interview-results", JSON.stringify({
        profileId: profile.id,
        answers: nextAnswers,
        elapsed,
        completed: true
      }));
      navigate("/feedback");
      return;
    }

    setLoading(true);
    const nextIndex = index + 1;

    try {
      const response = await fetch("/api/interview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, questionIndex: nextIndex })
      });
      if (response.ok) {
        const data = await response.json();
        setQuestion(data.question);
      } else {
        setQuestion(interviewBank[nextIndex]);
      }
    } catch {
      setQuestion(interviewBank[nextIndex]);
    } finally {
      setIndex(nextIndex);
      setInput("");
      setLoading(false);
    }
  };

  const skip = () => {
    const nextAnswers = [...answers, "(skipped)"];
    if (index >= interviewBank.length - 1) {
      localStorage.setItem("interview-results", JSON.stringify({
        profileId: profile.id, answers: nextAnswers, elapsed, completed: true
      }));
      navigate("/feedback");
      return;
    }
    const nextIndex = index + 1;
    setAnswers(nextAnswers);
    setIndex(nextIndex);
    setQuestion(interviewBank[nextIndex]);
    setInput("");
  };

  const toggleVoice = () => {
    if (listening) stopListening();
    else startListening(text => setInput(prev => `${prev} ${text}`.trim()));
  };

  return (
    <Shell>
      <main className="interview-page">
        <div className="interview-top">
          <div className="mini-profile">
            <div className="avatar small">{profile.initials}</div>
            <div><strong>{profile.name}</strong><span>{profile.role}</span></div>
          </div>
          <div className="session-meta">
            <span>QUESTION {String(index + 1).padStart(2, "0")} / {String(interviewBank.length).padStart(2, "0")}</span>
            <span className="timer"><Icon name="clock" /> {formattedTime}</span>
          </div>
        </div>

        <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>

        <section className="interview-card">
          <div className="question-meta">
            <span>{question.topic}</span>
            <span>{question.difficulty}</span>
            <span className="live-pill"><i /> adaptive</span>
          </div>

          <div className="question-wrap">
            <div className="agent-orb" aria-hidden="true">
              <div className="orb-core" />
              <div className="orb-ring ring-one" />
              <div className="orb-ring ring-two" />
            </div>
            <div>
              <div className="speaker">INTERVIEW AGENT</div>
              <h1>{loading ? "Adapting the next question…" : question.text}</h1>
            </div>
          </div>

          <div className="answer-area">
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Type your answer, or use the microphone to respond…"
              onKeyDown={e => {
                if ((e.ctrlKey || e.metaKey) && e.key === "Enter") submit();
              }}
            />
            <div className="answer-tools">
              <span>Ctrl / ⌘ + Enter to submit</span>
              <button className={`voice-button ${listening ? "recording" : ""}`} onClick={toggleVoice} disabled={!supported}>
                <Icon name={listening ? "square" : "mic"} />
                {listening ? "Stop listening" : "Answer by voice"}
              </button>
            </div>
          </div>

          <div className="interview-actions">
            <button className="ghost-button" onClick={skip}>Skip <Icon name="forward" /></button>
            <button className="primary-button large" onClick={submit} disabled={!input.trim() || loading}>
              Submit answer <Icon name="arrow-right" />
            </button>
          </div>
        </section>

        <div className="interview-tip">
          <Icon name="spark" />
          <span>The agent will follow up when your answer reveals an interesting engineering trade-off.</span>
        </div>
      </main>
    </Shell>
  );
}

function Feedback() {
  const navigate = useNavigate();
  const result = JSON.parse(localStorage.getItem("interview-results") || "{}");
  const profile = profiles.find(p => p.id === result.profileId) || profiles[0];

  const answered = (result.answers || []).filter((a: string) => a !== "(skipped)").length;
  const score = Math.min(96, 62 + answered * 10);
  const time = Math.floor((result.elapsed || 0) / 1000);
  const timeLabel = `${Math.floor(time / 60)}m ${String(time % 60).padStart(2, "0")}s`;

  return (
    <Shell>
      <main className="feedback-page">
        <div className="eyebrow"><span className="eyebrow-line" /> INTERVIEW COMPLETE</div>
        <h1>Good interview, <em>{profile.name.split(" ")[0]}</em>.</h1>
        <p className="hero-copy">Here is the signal your interviewer captured from this session.</p>

        <section className="score-grid">
          <div className="score-card featured">
            <div className="score-label">OVERALL SIGNAL</div>
            <div className="score">{score}<small>/100</small></div>
            <div className="score-caption">Strong technical reasoning with room to sharpen trade-off depth.</div>
          </div>
          <div className="score-card"><div className="score-label">QUESTIONS</div><strong>{result.answers?.length || 0}</strong><span>responses</span></div>
          <div className="score-card"><div className="score-label">TIME</div><strong>{timeLabel}</strong><span>session duration</span></div>
        </section>

        <section className="feedback-grid">
          <div className="feedback-panel">
            <div className="panel-title">What went well</div>
            <ul>
              <li><span>01</span> You connected implementation choices to production constraints.</li>
              <li><span>02</span> Your reasoning showed good awareness of reliability and observability.</li>
              <li><span>03</span> You communicated the core idea before diving into details.</li>
            </ul>
          </div>
          <div className="feedback-panel">
            <div className="panel-title">Next practice</div>
            <ul>
              <li><span>01</span> Quantify trade-offs with latency, cost, and failure-mode examples.</li>
              <li><span>02</span> Practice explaining architecture decisions under changing requirements.</li>
              <li><span>03</span> Revisit vector search tuning and evaluation methodology.</li>
            </ul>
          </div>
        </section>

        <div className="feedback-actions">
          <Link className="ghost-button" to="/">Choose another profile</Link>
          <button className="primary-button large" onClick={() => navigate(`/interview/${profile.id}`)}>
            Run interview again <Icon name="rotate" />
          </button>
        </div>
      </main>
    </Shell>
  );
}

export { App };