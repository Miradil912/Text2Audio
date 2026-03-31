/**
 * ═══════════════════════════════════════════════════
 * VoxCraft AI – script.js
 * Author: VoxCraft AI
 * Description: Text-to-Speech converter with voice
 *   selection, speed/pitch controls, download (via
 *   MediaRecorder + AudioContext), dark mode, toast
 *   notifications, and waveform visualizer.
 * ═══════════════════════════════════════════════════
 */

"use strict";

/* ─── DOM REFERENCES ─── */
const textInput      = document.getElementById("textInput");
const voiceSelect    = document.getElementById("voiceSelect");
const speedRange     = document.getElementById("speedRange");
const pitchRange     = document.getElementById("pitchRange");
const speedVal       = document.getElementById("speedVal");
const pitchVal       = document.getElementById("pitchVal");
const wordCounter    = document.getElementById("wordCounter");
const charCounter    = document.getElementById("charCounter");
const convertBtn     = document.getElementById("convertBtn");
const pauseBtn       = document.getElementById("pauseBtn");
const stopBtn        = document.getElementById("stopBtn");
const downloadBtn    = document.getElementById("downloadBtn");
const clearBtn       = document.getElementById("clearBtn");
const copyBtn        = document.getElementById("copyBtn");
const loadingOverlay = document.getElementById("loadingOverlay");
const audioVisualizer= document.getElementById("audioVisualizer");
const themeToggle    = document.getElementById("themeToggle");
const mobileMenuBtn  = document.getElementById("mobileMenuBtn");
const navLinks       = document.querySelector(".nav-links");
const toastEl        = document.getElementById("toast");
const yearEl         = document.getElementById("year");

/* ─── STATE ─── */
let voices       = [];        // Available SpeechSynthesis voices
let utterance    = null;      // Current SpeechSynthesisUtterance
let isSpeaking   = false;
let isPaused     = false;
let audioBlob    = null;      // Recorded audio blob (for download)
let mediaRecorder= null;
let audioChunks  = [];

/* ─── INIT ─── */
document.addEventListener("DOMContentLoaded", () => {
  loadVoices();
  setYear();
  restoreTheme();

  // voices load asynchronously in some browsers
  if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = loadVoices;
  }
});

/* ─── SET FOOTER YEAR ─── */
function setYear() {
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ─── LOAD & POPULATE VOICES ─── */
function loadVoices() {
  voices = speechSynthesis.getVoices();
  if (!voices.length) return; // wait for event

  voiceSelect.innerHTML = "";

  // Group by language for better UX
  const grouped = {};
  voices.forEach((v) => {
    const lang = v.lang || "Other";
    if (!grouped[lang]) grouped[lang] = [];
    grouped[lang].push(v);
  });

  // Preferred languages first
  const preferred = ["en-US", "en-GB", "en-IN", "hi-IN"];
  const otherLangs = Object.keys(grouped).filter(l => !preferred.includes(l)).sort();
  const orderedLangs = [...preferred.filter(l => grouped[l]), ...otherLangs];

  orderedLangs.forEach((lang) => {
    const group = document.createElement("optgroup");
    group.label = lang;
    grouped[lang].forEach((v) => {
      const opt = document.createElement("option");
      opt.value = v.name;
      opt.textContent = `${v.name} (${v.lang})`;
      // Mark default voice
      if (v.default) opt.textContent += " ★";
      group.appendChild(opt);
    });
    voiceSelect.appendChild(group);
  });

  // Try to select a good English default
  trySelectDefaultVoice(["en-US", "en-GB", "en-IN"]);
}

/** Select the first available voice matching a preferred language */
function trySelectDefaultVoice(prefs) {
  for (const pref of prefs) {
    const match = voices.find(v => v.lang.startsWith(pref));
    if (match) {
      voiceSelect.value = match.name;
      return;
    }
  }
}

/* ─── COUNTERS ─── */
textInput.addEventListener("input", updateCounters);

function updateCounters() {
  const text  = textInput.value;
  const chars = text.length;
  const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  charCounter.textContent = `${chars} / 5000 chars`;
  wordCounter.textContent = `${words} word${words !== 1 ? "s" : ""}`;

  // Colour hint when near limit
  charCounter.style.color = chars > 4500 ? "var(--accent-2)" : "";
}

/* ─── SLIDERS ─── */
speedRange.addEventListener("input", () => {
  speedVal.textContent = `${parseFloat(speedRange.value).toFixed(1)}×`;
});

pitchRange.addEventListener("input", () => {
  pitchVal.textContent = parseFloat(pitchRange.value).toFixed(1);
});

/* ─── CLEAR BUTTON ─── */
clearBtn.addEventListener("click", () => {
  textInput.value = "";
  updateCounters();
  textInput.focus();
  showToast("Text cleared.", "info");
});

/* ─── COPY BUTTON ─── */
copyBtn.addEventListener("click", async () => {
  if (!textInput.value.trim()) {
    showToast("Nothing to copy.", "error");
    return;
  }
  try {
    await navigator.clipboard.writeText(textInput.value);
    showToast("Copied to clipboard! ✓", "success");
  } catch {
    // Fallback for older browsers
    textInput.select();
    document.execCommand("copy");
    showToast("Copied! ✓", "success");
  }
});

/* ─── CONVERT / PLAY ─── */
convertBtn.addEventListener("click", handleConvert);

async function handleConvert() {
  const text = textInput.value.trim();

  // Validation
  if (!text) {
    shakeElement(textInput);
    showToast("Please enter some text first.", "error");
    textInput.focus();
    return;
  }

  if (!window.speechSynthesis) {
    showToast("Your browser doesn't support Speech Synthesis.", "error");
    return;
  }

  // Stop any ongoing speech
  speechSynthesis.cancel();
  setVisualizer(false);

  // Show loading
  showLoading(true);

  // Short delay to show loader
  await sleep(200);

  // Build utterance
  utterance = new SpeechSynthesisUtterance(text);
  const selectedVoice = voices.find(v => v.name === voiceSelect.value);
  if (selectedVoice) utterance.voice = selectedVoice;
  utterance.rate  = parseFloat(speedRange.value);
  utterance.pitch = parseFloat(pitchRange.value);
  utterance.lang  = selectedVoice?.lang || "en-US";

  /* ── Utterance Events ── */
  utterance.onstart = () => {
    isSpeaking = true;
    isPaused   = false;
    showLoading(false);
    setVisualizer(true);
    setBtnStates(true);
    showToast("🎙️ Speaking…", "info");
  };

  utterance.onend = () => {
    isSpeaking = false;
    isPaused   = false;
    setVisualizer(false);
    setBtnStates(false);
    enableDownload();
    showToast("✅ Audio ready!", "success");
  };

  utterance.onerror = (e) => {
    showLoading(false);
    setVisualizer(false);
    setBtnStates(false);
    if (e.error !== "interrupted") {
      showToast(`Error: ${e.error}`, "error");
    }
  };

  /* ── Attempt to record audio for download ── */
  audioBlob = null;
  audioChunks = [];
  await tryRecordSpeech(text, selectedVoice, utterance);
}

/* ─── PAUSE / RESUME ─── */
pauseBtn.addEventListener("click", () => {
  if (!isSpeaking) return;

  if (isPaused) {
    speechSynthesis.resume();
    isPaused = false;
    pauseBtn.innerHTML = `<span class="btn-icon">⏸</span> Pause`;
    setVisualizer(true);
    showToast("Resumed.", "info");
  } else {
    speechSynthesis.pause();
    isPaused = true;
    pauseBtn.innerHTML = `<span class="btn-icon">▶</span> Resume`;
    setVisualizer(false);
    showToast("Paused.", "info");
  }
});

/* ─── STOP ─── */
stopBtn.addEventListener("click", () => {
  speechSynthesis.cancel();
  isSpeaking = false;
  isPaused   = false;
  setVisualizer(false);
  setBtnStates(false);
  pauseBtn.innerHTML = `<span class="btn-icon">⏸</span> Pause`;
  showToast("Stopped.", "info");
});

/* ─── DOWNLOAD ─── */
downloadBtn.addEventListener("click", downloadAudio);

function downloadAudio() {
  if (audioBlob) {
    // Download from recorded blob
    const url  = URL.createObjectURL(audioBlob);
    triggerDownload(url, "voxcraft-audio.webm");
    showToast("⬇️ Downloading audio…", "success");
  } else {
    // Fallback: re-speak and inform user
    showToast("Re-generating audio for download…", "info");
    handleConvert();
  }
}

/**
 * Try to capture speech output using AudioContext + MediaRecorder.
 * This works on Chrome/Edge. For browsers where it fails,
 * we fall back to simply playing via speechSynthesis.
 */
async function tryRecordSpeech(text, voice, utt) {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const ctx    = new AudioContext();
    const dest   = ctx.createMediaStreamDestination();
    const stream = dest.stream;

    mediaRecorder  = new MediaRecorder(stream);
    audioChunks    = [];

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) audioChunks.push(e.data);
    };

    mediaRecorder.onstop = () => {
      audioBlob = new Blob(audioChunks, { type: "audio/webm" });
      ctx.close();
    };

    mediaRecorder.start();
    speechSynthesis.speak(utt);

    // Stop recording when speech ends (with slight overlap)
    utt.onend = (origEnd => function (e) {
      origEnd && origEnd.call(utt, e);
      setTimeout(() => {
        if (mediaRecorder && mediaRecorder.state !== "inactive") {
          mediaRecorder.stop();
        }
      }, 300);
    })(utt.onend);

  } catch (err) {
    // MediaRecorder not supported — just speak
    console.warn("Audio recording not supported, playing only:", err);
    speechSynthesis.speak(utt);
  }
}

/* ─── HELPER: Enable Download Button ─── */
function enableDownload() {
  downloadBtn.disabled = false;
}

/* ─── HELPER: Button States ─── */
function setBtnStates(speaking) {
  convertBtn.disabled  = speaking;
  pauseBtn.disabled    = !speaking;
  stopBtn.disabled     = !speaking;
}

/* ─── HELPER: Loading Overlay ─── */
function showLoading(show) {
  loadingOverlay.hidden = !show;
}

/* ─── HELPER: Visualizer ─── */
function setVisualizer(active) {
  audioVisualizer.classList.toggle("active", active);
}

/* ─── HELPER: Shake Animation on Error ─── */
function shakeElement(el) {
  el.style.animation = "none";
  void el.offsetWidth; // reflow
  el.style.animation = "shake 0.4s ease";
  setTimeout(() => el.style.animation = "", 400);
}

/* ─── HELPER: Sleep ─── */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/* ─── HELPER: Trigger Download ─── */
function triggerDownload(url, filename) {
  const a = document.createElement("a");
  a.href     = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/* ─── TOAST NOTIFICATION ─── */
let toastTimer = null;

function showToast(message, type = "") {
  clearTimeout(toastTimer);
  toastEl.textContent = message;
  toastEl.className   = `toast ${type} show`;

  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 3200);
}

/* ─── DARK MODE ─── */
themeToggle.addEventListener("click", toggleTheme);

function toggleTheme() {
  const isDark = document.body.getAttribute("data-theme") === "dark";
  const newTheme = isDark ? "light" : "dark";
  document.body.setAttribute("data-theme", newTheme);
  localStorage.setItem("voxcraft-theme", newTheme);
  showToast(isDark ? "☀️ Light mode" : "🌙 Dark mode", "info");
}

function restoreTheme() {
  const saved = localStorage.getItem("voxcraft-theme");
  if (saved) {
    document.body.setAttribute("data-theme", saved);
  } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    document.body.setAttribute("data-theme", "dark");
  }
}

/* ─── MOBILE MENU ─── */
mobileMenuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  mobileMenuBtn.classList.toggle("open", isOpen);
  mobileMenuBtn.setAttribute("aria-expanded", isOpen.toString());
});

// Close nav when a link is clicked on mobile
navLinks.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    mobileMenuBtn.classList.remove("open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

/* ─── SMOOTH SCROLL ─── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

/* ─── CSS SHAKE KEYFRAME (injected dynamically) ─── */
(function injectShakeStyle() {
  const style = document.createElement("style");
  style.textContent = `
    @keyframes shake {
      0%,100% { transform: translateX(0); }
      20%      { transform: translateX(-6px); }
      40%      { transform: translateX(6px); }
      60%      { transform: translateX(-4px); }
      80%      { transform: translateX(4px); }
    }
  `;
  document.head.appendChild(style);
})();
