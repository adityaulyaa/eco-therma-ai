import { useEffect, useId, useRef, useState } from "react";
import mqtt from "mqtt";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "./dashboard.css";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BrainCircuit,
  CircleDot,
  Clock3,
  Gauge,
  Leaf,
  Moon,
  Power,
  Sun,
  UserCheck,
  UserX,
} from "lucide-react";

const studioPhoto = "https://cdn.21st.dev/assets/mirror/ea/ea9270b3b7246283219ac52fa77a1213e9d1efb285d76348d3620609ba6cefa7.jpg";
const backgroundCredit = { label: "Photo by GoodLifeConstruction", href: "https://unsplash.com/photos/e0oJLc5FYsg" };

const modeConfig = {
  Cooling: { tone: "coral", icon: <Activity size={14} />, label: "Cooling" },
  Normal: { tone: "teal", icon: <CircleDot size={14} />, label: "Normal" },
  Eco: { tone: "teal", icon: <Leaf size={14} />, label: "Eco" },
};

const getRecommendation = (mode, setPoint) => {
  if (mode === "Cooling") {
    return `Ruangan panas dan aktif. AI mengatur AC pada ${setPoint}°C untuk pendinginan maksimum.`;
  }
  if (mode === "Normal") {
    return `Kondisi ruangan stabil. AI menetapkan suhu AC ${setPoint}°C untuk menjaga kenyamanan optimal.`;
  }
  return `AI mengaktifkan mode hemat energi dengan setpoint ${setPoint}°C untuk mengurangi konsumsi listrik.`;
};

const formatCount = {
  number: (value) => Math.round(value).toLocaleString("en-US"),
  score: (value) => value.toFixed(1),
  temperature: (value) => value.toFixed(1),
  percent: (value) => `${Math.round(value)}%`,
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Counter({ value, format = "number" }) {
  const ref = useRef(null);
  const previous = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.textContent = formatCount[format](value);
      previous.current = value;
      return;
    }
    const state = { value: previous.current };
    const tween = gsap.to(state, {
      value,
      duration: 0.75,
      ease: "power2.out",
      onUpdate: () => {
        previous.current = state.value;
        el.textContent = formatCount[format](state.value);
      },
    });
    return () => tween.kill();
  }, [value, format]);

  return <>
    <span ref={ref} aria-hidden="true">{formatCount[format](0)}</span>
    <span className="gd-sr">{formatCount[format](value)}</span>
  </>;
}

function Panel({ title, subtitle, action, className = "", children }) {
  return <section className={`gd-panel ${className}`} data-gd-enter>
    <header className="gd-panel-head">
      <div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>
      {action}
    </header>
    {children}
  </section>;
}

function Badge({ tone, children }) {
  return <span className="gd-status" data-state={tone}><i aria-hidden="true" />{children}</span>;
}

function Metric({ title, icon, value, format, change, attention, detail, tone, children }) {
  const numeric = typeof value === "number";
  return <article className="gd-metric" data-tone={tone} data-gd-enter>
    <div className="gd-metric-head"><span>{title}</span><span className="gd-metric-icon" aria-hidden="true">{icon}</span></div>
    <strong className="gd-metric-value">{numeric ? <Counter value={value} format={format} /> : value}</strong>
    <div className="gd-metric-caption">
      {change && <span className="gd-delta" data-attention={attention}>
        {change.startsWith("−") ? <ArrowDownRight aria-hidden="true" /> : <ArrowUpRight aria-hidden="true" />}{change}
      </span>}
      {children}
      {detail && <span>{detail}</span>}
    </div>
  </article>;
}

function curve(points) {
  return points.reduce((path, [x, y], index) => {
    if (index === 0) return `M ${x} ${y}`;
    const [previousX, previousY] = points[index - 1];
    const midpoint = (x + previousX) / 2;
    return `${path} C ${midpoint} ${previousY}, ${midpoint} ${y}, ${x} ${y}`;
  }, "");
}

const clock = (time) => new Date(time).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

// Temperature and cooling score have different units: each line is normalized to the plot, tooltip shows real values.
function TrendChart({ history }) {
  const fillId = `trend-fill-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [active, setActive] = useState(null);
  const svgRef = useRef(null);
  const revealed = useRef(false);
  const ready = history.length > 1;

  useGSAP(() => {
    if (revealed.current || !ready || !svgRef.current) return;
    revealed.current = true;
    if (prefersReducedMotion()) return;
    gsap.fromTo(svgRef.current.querySelector(".gd-line-reveal"),
      { clipPath: "inset(0 100% 0 0)" },
      { clipPath: "inset(0 0% 0 0)", duration: 0.74, ease: "power2.out", clearProps: "clipPath" });
  }, { dependencies: [ready], scope: svgRef });

  if (!ready) {
    return <p className="gd-empty" role="status">Menunggu data sensor MQTT...</p>;
  }

  const width = 600;
  const plotHeight = 204;
  const n = history.length;
  const temps = history.map((sample) => sample.temperature);
  const minT = Math.min(...temps);
  const maxT = Math.max(...temps);
  const spanT = Math.max(1, maxT - minT);
  const loT = minT - spanT * 0.15;
  const hiT = maxT + spanT * 0.25;
  const xAt = (index) => index * width / Math.max(1, n - 1);
  const tempPoints = history.map((sample, index) => [
    xAt(index),
    plotHeight - (sample.temperature - loT) / (hiT - loT) * plotHeight,
  ]);
  const scorePoints = history.map((sample, index) => [
    xAt(index),
    plotHeight - (Math.min(100, Math.max(0, sample.coolingScore)) / 100 * 0.8 + 0.1) * plotHeight,
  ]);
  const point = active === null ? undefined : tempPoints[active];
  const scorePoint = active === null ? undefined : scorePoints[active];
  const ticks = [hiT, loT + (hiT - loT) * 0.75, loT + (hiT - loT) * 0.5, loT + (hiT - loT) * 0.25, loT];
  const axisIndexes = [...new Set([0, Math.round((n - 1) * 0.25), Math.round((n - 1) * 0.5), Math.round((n - 1) * 0.75), n - 1])];

  return <figure className="gd-revenue-chart" aria-label="Tren suhu dan cooling score">
    <div className="gd-revenue-main">
      <div className="gd-chart-y" aria-hidden="true">{ticks.map((value, index) => <span key={index}>{value.toFixed(0)}°</span>)}</div>
      <div className="gd-line-plot" onMouseLeave={() => setActive(null)}>
        <svg ref={svgRef} viewBox={`0 0 ${width} ${plotHeight}`} preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id={fillId} x1="0" x2="0" y1="0" y2="1" gradientUnits="objectBoundingBox">
              <stop offset="0" stopColor="var(--gd-coral)" stopOpacity=".30" />
              <stop offset="1" stopColor="var(--gd-coral)" stopOpacity=".025" />
            </linearGradient>
          </defs>
          {ticks.map((tick, index) => <line className="gd-grid-line" key={index} x1="0" x2={width} y1={plotHeight * index / 4} y2={plotHeight * index / 4} />)}
          <g className="gd-line-reveal">
            <path d={`${curve(tempPoints)} L ${width} ${plotHeight} H 0 Z`} fill={`url(#${fillId})`} />
            <path className="gd-chart-path" data-tone="coral" d={curve(tempPoints)} />
            <path className="gd-chart-path" data-tone="teal" d={curve(scorePoints)} />
          </g>
          {point && scorePoint && <g>
            <line className="gd-line-cursor" x1={point[0]} x2={point[0]} y1="0" y2={plotHeight} />
            <circle cx={point[0]} cy={point[1]} r="4" fill="var(--gd-coral)" />
            <circle cx={scorePoint[0]} cy={scorePoint[1]} r="4" fill="var(--gd-teal)" />
          </g>}
        </svg>
        <div className="gd-chart-zones">
          {history.map((sample, index) => <button type="button" key={index}
            aria-label={`${clock(sample.t)}, suhu ${sample.temperature.toFixed(1)} derajat Celsius, cooling score ${sample.coolingScore.toFixed(1)}`}
            aria-pressed={active === index}
            onFocus={() => setActive(index)} onBlur={() => setActive(null)}
            onMouseEnter={() => setActive(index)} onClick={() => setActive(index)} />)}
        </div>
        {active !== null && <div className="gd-line-tooltip" style={{ "--gd-tooltip-x": `${active / (n - 1) * 100}%` }}>
          <strong>{clock(history[active].t)}</strong>
          <span>Temperatur <b>{history[active].temperature.toFixed(1)}°C</b></span>
          <span>Cooling score <b>{history[active].coolingScore.toFixed(1)}</b></span>
        </div>}
      </div>
    </div>
    <div className="gd-chart-axis" aria-hidden="true">
      {axisIndexes.map((index) => <span key={index}>{clock(history[index].t)}</span>)}
    </div>
  </figure>;
}

gsap.registerPlugin(useGSAP);

function App() {
  const [data, setData] = useState({
    temperature: 0,
    motion: 0,
    ac: "OFF",
    coolingScore: 0,
    mode: "Eco",
    setPoint: 24,
  });
  const [energyUsage, setEnergyUsage] = useState(0);
  const [efficiency, setEfficiency] = useState(0);
  const [isConnected, setIsConnected] = useState(false);
  const [history, setHistory] = useState([]);
  const [theme, setTheme] = useState("light");
  const root = useRef(null);

  useEffect(() => {
    const client = mqtt.connect("wss://broker.hivemq.com:8884/mqtt");

    client.on("connect", () => {
      console.log("MQTT Connected");
      setIsConnected(true);
      client.subscribe("ecotherma/sensor");
    });

    client.on("message", (_topic, message) => {
      try {
        const newData = JSON.parse(message.toString());
        setData(newData);

        const usage = Math.floor(Math.random() * 40) + 50;
        setEnergyUsage(usage);

        const score = Number(newData.coolingScore || 0);
        setEfficiency(Math.min(Math.max(Math.floor(score / 2), 15), 45));

        setHistory((items) => [...items, {
          t: Date.now(),
          temperature: Number(newData.temperature || 0),
          coolingScore: score,
        }].slice(-24));
      } catch (error) {
        console.log("MQTT Parse Error:", error);
      }
    });

    client.on("close", () => setIsConnected(false));
    client.on("error", () => setIsConnected(false));

    return () => client.end();
  }, []);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    timeline.from("[data-gd-enter]", { y: 18, opacity: 0, stagger: 0.045, duration: 0.5, clearProps: "transform,opacity" }, 0.04);
    timeline.from(".gd-fill", { scaleX: 0, duration: 0.58, stagger: 0.045, clearProps: "transform" }, 0.18);
  }, { scope: root });

  const temperature = Number(data.temperature || 0);
  const occupancy = data.motion === 1 ? "Occupied" : "Empty";
  const acStatus = data.ac || "OFF";
  const coolingScore = Number(data.coolingScore || 0);
  const aiMode = data.mode || "Eco";
  const setPoint = Number(data.setPoint || 24);
  const currentMode = modeConfig[aiMode] || modeConfig.Eco;
  const recommendation = getRecommendation(aiMode, setPoint);
  const lastSample = history.at(-1);

  return <div className="gd-app" data-theme={theme} ref={root}>
    <img className="gd-background" src={studioPhoto} alt="" aria-hidden="true" fetchPriority="high" />
    <div className="gd-surround">
      <header className="gd-top" data-gd-enter>
        <div className="gd-brand">
          <span className="gd-logo" aria-hidden="true"><Leaf /></span>
          <div><strong>ECOTHERMA</strong><small>Smart Building</small></div>
        </div>
        <div className="gd-top-status">
          <span className="gd-connection" data-state={isConnected ? "teal" : "coral"}>
            <i aria-hidden="true" />{isConnected ? "LIVE MQTT" : "DISCONNECTED"}
          </span>
        </div>
        <div className="gd-top-actions">
          <button type="button" className="gd-icon-button"
            title={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
            {theme === "light" ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
          </button>
        </div>
      </header>

      <div className="gd-stage-wrap">
        <main className="gd-stage">
          <div className="gd-stage-scroll">
            <header className="gd-view-head" data-gd-enter>
              <div>
                <h1>EcoTherma AI</h1>
                <p>Smart Sustainable Building Monitoring System</p>
              </div>
              <div className="gd-view-actions">
                <span className="gd-unit gd-updated">
                  <Clock3 aria-hidden="true" />{lastSample ? `Update ${clock(lastSample.t)}` : "Menunggu data sensor"}
                </span>
              </div>
            </header>

            <div className="gd-content">
              <div className="gd-command-grid">
                <Panel title="Room temperature" className="gd-balance" action={<span className="gd-unit">°C</span>}>
                  <div className="gd-balance-number"><Counter value={temperature} format="temperature" /></div>
                  <div className="gd-balance-change">
                    <span className="gd-delta" data-attention={occupancy === "Empty"}>
                      {occupancy === "Occupied" ? <UserCheck aria-hidden="true" /> : <UserX aria-hidden="true" />}{occupancy}
                    </span>
                    <span>Sensor PIR real-time</span>
                  </div>
                  <div className="gd-streams" aria-label="Status ringkas">
                    <div><span>AC</span><strong>{acStatus}</strong></div>
                    <div><span>Setpoint</span><strong>{setPoint}°C</strong></div>
                    <div><span>Mode</span><strong>{aiMode}</strong></div>
                  </div>
                </Panel>

                <div className="gd-summary">
                  <Metric title="AC Status" icon={<Power />} value={acStatus} detail={acStatus === "ON" ? "Pendinginan otomatis aktif" : "AC dalam keadaan siaga"}>
                    <Badge tone={currentMode.tone}>{aiMode.toUpperCase()}</Badge>
                  </Metric>
                  <Metric title="Room Status" icon={occupancy === "Occupied" ? <UserCheck /> : <UserX />} value={occupancy} detail="Sensor PIR mendeteksi aktivitas" />
                  <Metric title="AI Mode" icon={<BrainCircuit />} value={aiMode} detail="Dynamic environmental adaptation" />
                  <Metric title="Cooling Score" icon={<Gauge />} value={coolingScore} format="score" tone="teal" detail="Adaptive AI scoring engine" />
                </div>

                <Panel title="AI Recommendation" subtitle="Dynamic environmental adaptation" className="gd-command-chart">
                  <div className="gd-approval-content">
                    <span className="gd-list-icon" aria-hidden="true"><BrainCircuit /></span>
                    <div>
                      <strong>{currentMode.label} mode</strong>
                      <small>Setpoint {setPoint}°C · Cooling score {coolingScore.toFixed(1)}</small>
                    </div>
                    <Badge tone={acStatus === "ON" ? "teal" : "coral"}>{acStatus}</Badge>
                  </div>
                  <p className="gd-reco-text">{recommendation}</p>
                </Panel>

                <div className="gd-command-side">
                  <Panel title="Energy usage" subtitle="Beban konsumsi daya real-time" className="gd-capacity">
                    <div className="gd-capacity-track" role="meter" aria-label="Beban energi saat ini" aria-valuenow={energyUsage} aria-valuemin={0} aria-valuemax={100}>
                      <span className="gd-fill" style={{ width: `${energyUsage}%` }} />
                    </div>
                    <div className="gd-capacity-label">
                      <span><strong>{energyUsage}%</strong> current load</span>
                      <span>100% overload</span>
                    </div>
                  </Panel>
                  <Panel title="Energy saving" className="gd-approvals">
                    <div className="gd-approval-content">
                      <span className="gd-list-icon" aria-hidden="true"><Leaf /></span>
                      <div>
                        <strong><Counter value={efficiency} format="percent" /></strong>
                        <small>Efisiensi energi meningkat</small>
                      </div>
                      <ArrowUpRight aria-hidden="true" />
                    </div>
                    <div className="gd-capacity-track gd-saving-track" role="meter" aria-label="Efisiensi energi" aria-valuenow={efficiency} aria-valuemin={0} aria-valuemax={100}>
                      <span className="gd-fill" style={{ width: `${efficiency}%` }} />
                    </div>
                  </Panel>
                </div>

                <Panel title="Live trend" subtitle="Suhu ruangan & cooling score · sesi ini" className="gd-activity"
                  action={<div className="gd-legend">
                    <span><i data-tone="coral" aria-hidden="true" />Suhu</span>
                    <span><i data-tone="teal" aria-hidden="true" />Cooling score</span>
                  </div>}>
                  <TrendChart history={history} />
                </Panel>
              </div>
            </div>
          </div>
        </main>
      </div>

      <footer className="gd-footer">
        <span>EcoTherma AI Dashboard v1.0.0</span>
        <a href={backgroundCredit.href} target="_blank" rel="noreferrer">
          {backgroundCredit.label}<ArrowUpRight aria-hidden="true" />
        </a>
      </footer>
    </div>
  </div>;
}

export default App;
