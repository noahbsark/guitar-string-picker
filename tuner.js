const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const NOTE_INDEX = NOTE_NAMES.reduce((notes, name, index) => {
  notes[name] = index;
  return notes;
}, {});

const TUNINGS = {
  standard: {
    label: "Standard",
    targets: [
      makeTarget("E2", "Low E"),
      makeTarget("A2", "A"),
      makeTarget("D3", "D"),
      makeTarget("G3", "G"),
      makeTarget("B3", "B"),
      makeTarget("E4", "High E")
    ]
  },
  dropD: {
    label: "Drop D",
    targets: [
      makeTarget("D2", "Low D"),
      makeTarget("A2", "A"),
      makeTarget("D3", "D"),
      makeTarget("G3", "G"),
      makeTarget("B3", "B"),
      makeTarget("E4", "High E")
    ]
  },
  halfStepDown: {
    label: "Half-step down",
    targets: [
      makeTarget("D#2", "Low D#"),
      makeTarget("G#2", "G#"),
      makeTarget("C#3", "C#"),
      makeTarget("F#3", "F#"),
      makeTarget("A#3", "A#"),
      makeTarget("D#4", "High D#")
    ]
  },
  wholeStepDown: {
    label: "Whole step down",
    targets: [
      makeTarget("D2", "Low D"),
      makeTarget("G2", "G"),
      makeTarget("C3", "C"),
      makeTarget("F3", "F"),
      makeTarget("A3", "A"),
      makeTarget("D4", "High D")
    ]
  },
  dadgad: {
    label: "DADGAD",
    targets: [
      makeTarget("D2", "Low D"),
      makeTarget("A2", "A"),
      makeTarget("D3", "D"),
      makeTarget("G3", "G"),
      makeTarget("A3", "A"),
      makeTarget("D4", "High D")
    ]
  },
  openG: {
    label: "Open G",
    targets: [
      makeTarget("D2", "Low D"),
      makeTarget("G2", "G"),
      makeTarget("D3", "D"),
      makeTarget("G3", "G"),
      makeTarget("B3", "B"),
      makeTarget("D4", "High D")
    ]
  },
  openD: {
    label: "Open D",
    targets: [
      makeTarget("D2", "Low D"),
      makeTarget("A2", "A"),
      makeTarget("D3", "D"),
      makeTarget("F#3", "F#"),
      makeTarget("A3", "A"),
      makeTarget("D4", "High D")
    ]
  },
  openC: {
    label: "Open C",
    targets: [
      makeTarget("C2", "Low C"),
      makeTarget("G2", "G"),
      makeTarget("C3", "C"),
      makeTarget("G3", "G"),
      makeTarget("C4", "C"),
      makeTarget("E4", "High E")
    ]
  }
};

const tuner = {
  audioContext: null,
  analyser: null,
  source: null,
  stream: null,
  buffer: null,
  frameId: null,
  target: "auto",
  tuning: "standard"
};

const elements = {
  start: document.getElementById("tuner-start"),
  stop: document.getElementById("tuner-stop"),
  status: document.getElementById("tuner-status"),
  note: document.getElementById("tuner-note"),
  direction: document.getElementById("tuner-direction"),
  frequency: document.getElementById("tuner-frequency"),
  target: document.getElementById("tuner-target"),
  cents: document.getElementById("tuner-cents"),
  needle: document.getElementById("tuner-needle"),
  targetLabel: document.getElementById("tuner-target-label"),
  targets: document.getElementById("tuner-targets"),
  tunings: document.getElementById("tuner-tunings"),
  noteCopy: document.getElementById("tuner-note-copy")
};

renderTuningButtons();
renderTargetButtons();
updateTargetDisplay();

elements.start.addEventListener("click", startTuner);
elements.stop.addEventListener("click", stopTuner);
elements.targets.addEventListener("click", (event) => {
  const button = event.target.closest("[data-note]");
  if (!button) return;
  tuner.target = button.dataset.note;
  renderTargetButtons();
  updateTargetDisplay();
});
elements.tunings.addEventListener("click", (event) => {
  const button = event.target.closest("[data-tuning]");
  if (!button || !TUNINGS[button.dataset.tuning]) return;
  tuner.tuning = button.dataset.tuning;
  tuner.target = "auto";
  renderTuningButtons();
  renderTargetButtons();
  updateTargetDisplay();
  setStatus("Ready", `${currentTuning().label} selected. Pluck one open string after starting the tuner.`);
});

async function startTuner() {
  if (!navigator.mediaDevices?.getUserMedia) {
    setStatus("Mic unavailable", "This browser does not expose microphone access here.");
    return;
  }

  try {
    elements.start.disabled = true;
    setStatus("Starting", "Allow microphone access, then pluck one open string.");

    tuner.stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false
      }
    });
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) throw new Error("AudioContext is unavailable.");
    tuner.audioContext = new AudioContextClass();
    tuner.analyser = tuner.audioContext.createAnalyser();
    tuner.analyser.fftSize = 4096;
    tuner.analyser.smoothingTimeConstant = 0;
    tuner.source = tuner.audioContext.createMediaStreamSource(tuner.stream);
    tuner.source.connect(tuner.analyser);
    tuner.buffer = new Float32Array(tuner.analyser.fftSize);

    elements.stop.disabled = false;
    setStatus("Listening", "Pluck one string and let it ring.");
    updateTuner();
  } catch (error) {
    elements.start.disabled = false;
    stopTuner();
    setStatus("Mic blocked", "Microphone access was blocked or is unavailable on this page.");
  }
}

function stopTuner() {
  if (tuner.frameId) cancelAnimationFrame(tuner.frameId);
  if (tuner.stream) tuner.stream.getTracks().forEach((track) => track.stop());
  if (tuner.audioContext) tuner.audioContext.close();

  tuner.frameId = null;
  tuner.stream = null;
  tuner.audioContext = null;
  tuner.analyser = null;
  tuner.source = null;
  tuner.buffer = null;

  elements.start.disabled = false;
  elements.stop.disabled = true;
  elements.note.textContent = "--";
  elements.frequency.textContent = "-- Hz";
  elements.cents.textContent = "-- cents";
  elements.needle.style.left = "50%";
  updateTargetDisplay();
  setStatus("Stopped", "Tap Start tuner when you are ready.");
}

function updateTuner() {
  if (!tuner.analyser || !tuner.buffer) return;
  tuner.analyser.getFloatTimeDomainData(tuner.buffer);
  const pitch = detectPitch(tuner.buffer, tuner.audioContext.sampleRate);

  if (!pitch) {
    elements.note.textContent = "--";
    elements.frequency.textContent = "-- Hz";
    elements.cents.textContent = "-- cents";
    elements.needle.style.left = "50%";
    updateTargetDisplay();
    setStatus("Listening", "Pluck one string clearly.");
    tuner.frameId = requestAnimationFrame(updateTuner);
    return;
  }

  const target = tuner.target === "auto" ? nearestTuningTarget(pitch) : targetNote(tuner.target);
  const cents = centsOff(pitch, target.frequency);
  renderPitch(pitch, target, cents);
  tuner.frameId = requestAnimationFrame(updateTuner);
}

function renderPitch(pitch, target, cents) {
  const roundedCents = Math.round(cents);
  const clamped = clamp(roundedCents, -50, 50);
  const needlePosition = 50 + clamped;
  const inTune = Math.abs(roundedCents) <= 5;

  elements.note.textContent = target.label;
  elements.frequency.textContent = `${pitch.toFixed(1)} Hz`;
  updateTargetDisplay(target);
  elements.cents.textContent = `${roundedCents > 0 ? "+" : ""}${roundedCents} cents`;
  elements.needle.style.left = `${needlePosition}%`;

  if (inTune) {
    setStatus("In tune", "Good. The needle is centered.");
    elements.direction.textContent = "In tune";
  } else if (roundedCents < 0) {
    setStatus("Flat", "Tune up a little.");
    elements.direction.textContent = `${Math.abs(roundedCents)} cents flat. Tune up.`;
  } else {
    setStatus("Sharp", "Tune down a little.");
    elements.direction.textContent = `${roundedCents} cents sharp. Tune down.`;
  }
}

function renderTuningButtons() {
  elements.tunings.innerHTML = Object.entries(TUNINGS)
    .map(([key, tuning]) => {
      const selected = tuner.tuning === key ? " is-selected" : "";
      return `<button class="tuning-button${selected}" type="button" data-tuning="${key}">${tuning.label}</button>`;
    })
    .join("");
}

function renderTargetButtons() {
  const targets = currentTargets();
  elements.targetLabel.textContent = `${currentTuning().label} string targets`;
  elements.targets.innerHTML = [
    `<button class="target-button${tuner.target === "auto" ? " is-selected" : ""}" type="button" data-note="auto">Auto</button>`,
    ...targets.map((target) => {
      const selected = tuner.target === target.key ? " is-selected" : "";
      return `<button class="target-button${selected}" type="button" data-note="${target.key}">${target.label}</button>`;
    })
  ].join("");
  elements.noteCopy.textContent = `Use one plucked string at a time. Pick Auto for ${currentTuning().label}, or choose a string target if the room is noisy.`;
}

function updateTargetDisplay(detectedTarget) {
  if (tuner.target === "auto") {
    elements.target.textContent = detectedTarget
      ? `Auto: ${detectedTarget.label} (${detectedTarget.note})`
      : `Auto (${currentTuning().label})`;
    return;
  }

  const target = targetNote(tuner.target);
  elements.target.textContent = `${target.label} (${target.note})`;
}

function currentTuning() {
  return TUNINGS[tuner.tuning] || TUNINGS.standard;
}

function currentTargets() {
  return currentTuning().targets;
}

function targetNote(key) {
  return currentTargets().find((target) => target.key === key) || currentTargets()[0];
}

function nearestTuningTarget(frequency) {
  return currentTargets().reduce((best, target) => {
    const distance = Math.abs(centsOff(frequency, target.frequency));
    return distance < best.distance ? { target, distance } : best;
  }, { target: currentTargets()[0], distance: Infinity }).target;
}

function makeTarget(note, label) {
  return {
    key: note,
    label,
    note,
    frequency: frequencyFromNote(note)
  };
}

function frequencyFromNote(note) {
  const match = note.match(/^([A-G]#?)(-?\d+)$/);
  if (!match) throw new Error(`Invalid note name: ${note}`);

  const [, name, octave] = match;
  const midi = (Number(octave) + 1) * 12 + NOTE_INDEX[name];
  return 440 * 2 ** ((midi - 69) / 12);
}

function detectPitch(buffer, sampleRate) {
  const size = buffer.length;
  let rms = 0;
  for (let i = 0; i < size; i += 1) rms += buffer[i] * buffer[i];
  rms = Math.sqrt(rms / size);
  if (rms < 0.012) return null;

  const minLag = Math.floor(sampleRate / 1000);
  const maxLag = Math.min(Math.floor(sampleRate / 60), Math.floor(size / 2));
  const correlations = new Float32Array(maxLag + 1);
  correlations[0] = 1;

  for (let lag = minLag; lag <= maxLag; lag += 1) {
    const sampleCount = Math.min(2048, size - lag);
    let sum = 0;
    let energyA = 0;
    let energyB = 0;

    for (let i = 0; i < sampleCount; i += 1) {
      const a = buffer[i];
      const b = buffer[i + lag];
      sum += a * b;
      energyA += a * a;
      energyB += b * b;
    }

    const correlation = energyA && energyB ? sum / Math.sqrt(energyA * energyB) : 0;
    correlations[lag] = correlation;
  }

  let searchStart = minLag;
  while (searchStart + 1 <= maxLag && correlations[searchStart] > correlations[searchStart + 1]) {
    searchStart += 1;
  }

  let bestLag = -1;
  let bestCorrelation = 0;
  for (let lag = searchStart + 1; lag < maxLag; lag += 1) {
    const isPeak = correlations[lag] >= correlations[lag - 1] && correlations[lag] >= correlations[lag + 1];
    if (isPeak && correlations[lag] > 0.72) {
      bestLag = lag;
      bestCorrelation = correlations[lag];
      break;
    }
    if (correlations[lag] > bestCorrelation) {
      bestCorrelation = correlations[lag];
      bestLag = lag;
    }
  }

  if (bestLag < 0 || bestCorrelation < 0.72) return null;
  const betterTau = parabolicTau(correlations, bestLag);
  return sampleRate / betterTau;
}

function parabolicTau(values, tau) {
  const left = values[tau - 1] || values[tau];
  const center = values[tau];
  const right = values[tau + 1] || values[tau];
  const divisor = left - 2 * center + right;
  if (Math.abs(divisor) < 0.000001) return tau;
  return tau + (left - right) / (2 * divisor);
}

function centsOff(frequency, targetFrequency) {
  return 1200 * Math.log2(frequency / targetFrequency);
}

function setStatus(status, direction) {
  elements.status.textContent = status;
  if (direction) elements.direction.textContent = direction;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
