import React, { useEffect, useState } from 'react';
import mqtt from "mqtt";

// ICONS
import {
  Thermometer,
  UserCheck,
  UserX,
  Power,
  Leaf,
  Zap,
  Building2,
  BrainCircuit,
  Gauge
} from 'lucide-react';

function App() {

  // =========================
  // REALTIME DATA STATE
  // =========================

  const [data, setData] = useState({
    temperature: 0,
    motion: 0,
    ac: "OFF",
    coolingScore: 0,
    mode: "Eco",
    setPoint: 24
  });

  // =========================
  // ADDITIONAL STATES
  // =========================

  const [energyUsage, setEnergyUsage] = useState(0);
  const [efficiency, setEfficiency] = useState(0);

  // =========================
  // MQTT CONNECTION
  // =========================

  useEffect(() => {

    // CONNECT MQTT
    const client = mqtt.connect(
      "wss://broker.hivemq.com:8884/mqtt"
    );

    // SUCCESS CONNECT
    client.on("connect", () => {

      console.log("MQTT Connected");

      // SUBSCRIBE TOPIC
      client.subscribe("ecotherma/sensor");

    });

    // RECEIVE DATA
    client.on("message", (topic, message) => {

      try {

        const newData = JSON.parse(
          message.toString()
        );

        console.log("MQTT Data:", newData);

        // UPDATE STATE
        setData(newData);

        // ENERGY USAGE SIMULATION
        const usage =
          Math.floor(Math.random() * 40) + 50;

        setEnergyUsage(usage);

        // AI EFFICIENCY CALCULATION
        const score =
          Number(newData.coolingScore || 0);

        const calculatedEfficiency =
          Math.min(
            Math.max(
              Math.floor(score / 2),
              15
            ),
            45
          );

        setEfficiency(calculatedEfficiency);

      } catch (error) {

        console.log("MQTT Parse Error:", error);

      }

    });

    // CLEANUP
    return () => {

      client.end();

    };

  }, []);

  // =========================
  // DERIVED DATA
  // =========================

  const temperature =
    data.temperature || 0;

  const occupancy =
    data.motion === 1
      ? "Occupied"
      : "Empty";

  const acStatus =
    data.ac || "OFF";

  const coolingScore =
    Number(data.coolingScore || 0);

  const aiMode =
    data.mode || "Eco";

  const setPoint =
    data.setPoint || 24;

  // =========================
  // AI RECOMMENDATION
  // =========================

  let recommendation =
    "AI menjaga efisiensi energi.";

  if (aiMode === "Cooling") {

    recommendation =
      `Ruangan panas dan aktif. AI mengatur AC pada ${setPoint}°C untuk pendinginan maksimum.`;

  }
  else if (aiMode === "Normal") {

    recommendation =
      `Kondisi ruangan stabil. AI menetapkan suhu AC ${setPoint}°C untuk menjaga kenyamanan optimal.`;

  }
  else {

    recommendation =
      `AI mengaktifkan mode hemat energi dengan setpoint ${setPoint}°C untuk mengurangi konsumsi listrik.`;

  }

  // =========================
  // UI
  // =========================

  return (

    <div className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-fuchsia-500/30">

      {/* HEADER */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-10 px-6 py-5 md:px-12">

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">

          <div className="flex items-center gap-4">

            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 ring-1 ring-indigo-400/30">

              <Building2 size={24} />

            </div>

            <div>

              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">

                EcoTherma{" "}

                <span className="bg-gradient-to-r from-fuchsia-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                  AI Dashboard
                </span>

              </h1>

              <p className="text-xs md:text-sm font-medium text-slate-500 mt-0.5">
                Smart Sustainable Building Monitoring System
              </p>

            </div>

          </div>

          {/* STATUS */}
          <div className="self-start md:self-center flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-400 border border-emerald-500/20 shadow-inner">

            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,1)]" />

            AI MQTT REALTIME ACTIVE

          </div>

        </div>

      </header>

      {/* MAIN */}
      <main className="max-w-7xl mx-auto p-6 md:p-12 space-y-8">

        {/* CARD GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* TEMPERATURE */}
          <div className="group relative overflow-hidden bg-slate-900/60 rounded-3xl border border-slate-900 p-6 shadow-2xl transition-all duration-300 hover:border-orange-500/30 hover:shadow-orange-500/5">

            <div className="flex items-center justify-between">

              <span className="text-sm font-semibold text-slate-500 tracking-wider uppercase">
                Temperature
              </span>

              <div className="p-2.5 rounded-2xl bg-orange-500/10 text-orange-400 ring-1 ring-orange-500/20">

                <Thermometer size={20} />

              </div>

            </div>

            <div className="mt-4 flex items-baseline gap-1">

              <span className="text-4xl font-black text-white tracking-tight">
                {temperature}
              </span>

              <span className="text-xl font-bold text-orange-400">
                °C
              </span>

            </div>

            <p className="text-xs font-medium text-amber-500/80 mt-4 flex items-center gap-1.5">

              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />

              Monitoring suhu real-time

            </p>

          </div>

          {/* ROOM STATUS */}
          <div className="group relative overflow-hidden bg-slate-900/60 rounded-3xl border border-slate-900 p-6 shadow-2xl transition-all duration-300 hover:border-indigo-500/30 hover:shadow-indigo-500/5">

            <div className="flex items-center justify-between">

              <span className="text-sm font-semibold text-slate-500 tracking-wider uppercase">
                Room Status
              </span>

              <div className={`p-2.5 rounded-2xl ${occupancy === "Occupied"
                  ? "bg-indigo-500/10 text-indigo-400 ring-1 ring-indigo-500/20"
                  : "bg-slate-800 text-slate-500"
                }`}>

                {
                  occupancy === "Occupied"
                    ? <UserCheck size={20} />
                    : <UserX size={20} />
                }

              </div>

            </div>

            <div className="mt-4">

              <h3 className="text-3xl font-black text-white tracking-tight">
                {occupancy}
              </h3>

            </div>

            <p className="text-xs font-medium text-slate-500 mt-5 flex items-center gap-1.5">
              Sensor PIR mendeteksi aktivitas
            </p>

          </div>

          {/* AC STATUS */}
          <div className="group relative overflow-hidden bg-slate-900/60 rounded-3xl border border-slate-900 p-6 shadow-2xl transition-all duration-300 hover:border-cyan-500/30 hover:shadow-cyan-500/5">

            <div className="flex items-center justify-between">

              <span className="text-sm font-semibold text-slate-500 tracking-wider uppercase">
                AC Status
              </span>

              <div className={`p-2.5 rounded-2xl ${acStatus === "ON"
                  ? "bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/20 animate-pulse"
                  : "bg-rose-500/10 text-rose-400"
                }`}>

                <Power size={20} />

              </div>

            </div>

            <div className="mt-4 flex items-center gap-3">

              <h3 className="text-3xl font-black text-white tracking-tight">
                {acStatus}
              </h3>

              <span className="inline-flex items-center rounded-md bg-cyan-500/10 px-2 py-0.5 text-xs font-medium text-cyan-400 ring-1 ring-inset ring-cyan-400/20">
                {aiMode.toUpperCase()}
              </span>

            </div>

            <div className="mt-4 space-y-2">

              <p className="text-xs font-medium text-cyan-400/80 flex items-center gap-1.5">
                Sistem pendinginan otomatis aktif
              </p>

              <div className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-3 py-2 border border-cyan-500/20">

                <span className="text-[10px] uppercase tracking-wider text-slate-400">
                  AI SetPoint
                </span>

                <span className="text-lg font-black text-cyan-400">
                  {setPoint}°C
                </span>

              </div>

            </div>

          </div>

          {/* COOLING SCORE */}
          <div className="group relative overflow-hidden bg-slate-900/60 rounded-3xl border border-fuchsia-500/20 p-6 shadow-2xl transition-all duration-300 hover:border-fuchsia-500/40">

            <div className="flex items-center justify-between">

              <span className="text-sm font-semibold text-fuchsia-300 tracking-wider uppercase">
                Cooling Score
              </span>

              <div className="p-2.5 rounded-2xl bg-fuchsia-500/10 text-fuchsia-400">

                <Gauge size={20} />

              </div>

            </div>

            <div className="mt-4">

              <h3 className="text-4xl font-black text-white">
                {coolingScore.toFixed(1)}
              </h3>

            </div>

            <p className="text-xs text-fuchsia-300/70 mt-4">
              Adaptive AI scoring engine
            </p>

          </div>

          {/* AI MODE */}
          <div className="group relative overflow-hidden bg-slate-900/60 rounded-3xl border border-cyan-500/20 p-6 shadow-2xl transition-all duration-300 hover:border-cyan-500/40">

            <div className="flex items-center justify-between">

              <span className="text-sm font-semibold text-cyan-300 tracking-wider uppercase">
                AI Mode
              </span>

              <div className="p-2.5 rounded-2xl bg-cyan-500/10 text-cyan-400">

                <BrainCircuit size={20} />

              </div>

            </div>

            <div className="mt-4">

              <h3 className="text-3xl font-black text-white">
                {aiMode}
              </h3>

            </div>

            <p className="text-xs text-cyan-300/70 mt-4">
              Dynamic environmental adaptation
            </p>

          </div>

          {/* ENERGY SAVING */}
          <div className="group relative overflow-hidden bg-gradient-to-br from-fuchsia-900/40 via-indigo-950/40 to-slate-900 rounded-3xl border border-fuchsia-500/20 p-6 shadow-2xl shadow-fuchsia-950/20 transition-all duration-300 hover:border-fuchsia-500/40">

            <div className="absolute -bottom-6 -right-6 text-fuchsia-500/5 pointer-events-none transform -rotate-12 group-hover:scale-110 transition-transform duration-500">

              <Leaf size={140} />

            </div>

            <div className="flex items-center justify-between">

              <span className="text-sm font-semibold text-fuchsia-300/70 tracking-wider uppercase">
                Energy Saving
              </span>

              <div className="p-2.5 rounded-2xl bg-fuchsia-500/20 text-fuchsia-400 ring-1 ring-fuchsia-400/30">

                <Leaf size={20} />

              </div>

            </div>

            <div className="mt-4 flex items-baseline gap-1">

              <span className="text-4xl font-black text-white tracking-tight">
                {efficiency}
              </span>

              <span className="text-xl font-bold text-fuchsia-400">
                %
              </span>

            </div>

            <p className="text-xs font-medium text-fuchsia-300/80 mt-4 flex items-center gap-1.5">
              Efisiensi energi meningkat
            </p>

          </div>

        </div>

        {/* AI RECOMMENDATION */}
        <div className="bg-gradient-to-r from-indigo-950/40 to-slate-900/60 rounded-3xl border border-indigo-500/20 p-6 shadow-2xl">

          <div className="flex items-start gap-4">

            <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400">

              <BrainCircuit size={28} />

            </div>

            <div>

              <h2 className="text-xl font-bold text-white mb-2">
                AI Recommendation
              </h2>

              <p className="text-slate-300 leading-relaxed">
                {recommendation}
              </p>

            </div>

          </div>

        </div>

        {/* ENERGY MONITORING */}
        <div className="bg-slate-900/40 rounded-3xl border border-slate-900 p-6 md:p-8 shadow-2xl">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">

            <div className="flex items-center gap-3">

              <div className="p-2.5 rounded-2xl bg-slate-800 text-slate-300 border border-slate-700/50">

                <Zap size={22} />

              </div>

              <div>

                <h2 className="text-xl font-extrabold text-white tracking-tight">
                  Energy Usage Monitoring
                </h2>

                <p className="text-xs text-slate-500 mt-0.5">
                  Beban konsumsi daya real-time infrastruktur gedung
                </p>

              </div>

            </div>

            <span className="self-start sm:self-center px-3 py-1.5 rounded-xl bg-slate-800 text-sm font-mono font-bold text-slate-300 border border-slate-700/60 shadow-inner">
              LOAD: {energyUsage}%
            </span>

          </div>

          {/* PROGRESS BAR */}
          <div className="relative">

            <div className="w-full bg-slate-950 rounded-2xl h-8 overflow-hidden p-1 border border-slate-900 flex shadow-inner">

              <div
                className="bg-gradient-to-r from-emerald-500 via-amber-400 to-rose-500 h-full rounded-xl transition-all duration-500 relative shadow-[0_0_15px_rgba(245,158,11,0.15)]"
                style={{ width: `${energyUsage}%` }}
              >

                <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent rounded-xl" />

                <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(0,0,0,0.15)_25%,transparent_25%,transparent_50%,rgba(0,0,0,0.15)_50%,rgba(0,0,0,0.15)_75%,transparent_75%,transparent)] bg-[length:8px_8px]" />

              </div>

            </div>

          </div>

          <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-slate-500 px-1">

            <span>0% / IDLE</span>

            <span className="text-slate-400 font-semibold">
              CURRENT LOAD STATUS: {energyUsage}%
            </span>

            <span>100% / OVERLOAD</span>

          </div>

        </div>

      </main>

    </div>

  );
}

export default App;