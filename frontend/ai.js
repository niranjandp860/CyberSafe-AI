
(function () {
  "use strict";

  // Backend API
  const API = (
  window.CYBERSAFE_API_URL || "https://cybersafe-ai-x63k.onrender.com"
).replace(/\/$/, "");
  const $ = id => document.getElementById(id);

  let activeMode = "message";

  // Safely escape text before displaying it as HTML
  const esc = value =>
    String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char]));

  // API request handler
  async function request(path, options = {}) {
    const response = await fetch(API + path, options);

    const data = await response.json().catch(() => ({
      detail: "Invalid server response"
    }));

    if (!response.ok) {
      throw new Error(data.detail || "Analysis failed");
    }

    return data;
  }

  // Display status messages
  function status(message, error = false) {
    const element = $("aiStatus");

    if (!element) return;

    element.textContent = message;
    element.classList.toggle("error", error);
  }

  // Switch between Message, URL and QR modes
  function switchMode(mode) {
    activeMode = mode;

    document.querySelectorAll("[data-ai-tab]").forEach(tab => {
      tab.classList.toggle(
        "active",
        tab.dataset.aiTab === mode
      );
    });

    document.querySelectorAll(".ai-panel").forEach(panel => {
      panel.hidden = panel.id !== "ai-" + mode + "-panel";
    });

    const input = $("messageInput");
    const label = $("unifiedInputLabel");

    if (input) {
      if (mode === "message") {
        input.placeholder =
          "Paste a suspicious SMS, WhatsApp message or email...";
      } else if (mode === "url") {
        input.placeholder =
          "Paste a suspicious website URL, e.g. https://example.com";
      } else {
        input.placeholder =
          "Upload a QR-code image using the upload button...";
      }
    }

    if (label) {
      label.textContent =
        mode === "message" ? "Enter suspicious message" :
        mode === "url" ? "Enter website URL" :
        "Upload QR-code image";
    }

    // Clear previously selected image when changing modes
    const file = $("evidenceInput");
    const preview = $("imagePreview");

    if (file) file.value = "";

    if (preview) {
      preview.innerHTML = "";
      preview.classList.add("hidden");
    }

    status(
      mode === "message" ? "Ready to check a suspicious message." :
      mode === "url" ? "Ready to check a website URL." :
      "Upload a QR-code image to scan."
    );
  }

  // Display analysis results
  function showResult(data) {
    const score = Math.max(
      0,
      Math.min(100, Number(data.risk_score) || 0)
    );

    const level =
      score >= 70 ? "High Risk" :
      score >= 40 ? "Medium Risk" :
      "Lower Risk";

    if ($("riskLevel")) {
      $("riskLevel").textContent =
        level + " · " + (data.label || data.prediction || "");
    }

    if ($("riskScore")) {
      $("riskScore").textContent = score;
    }

    if ($("scoreFill")) {
      const fill = $("scoreFill");

      fill.style.width = score + "%";

      fill.className =
        "score-fill " +
        (score >= 70 ? "fill-red" :
         score >= 40 ? "fill-orange" :
         "fill-green");
    }

    // Display warning indicators
    const reasons = $("reasons");

    if (reasons) {
      reasons.innerHTML = "";

      const indicators = Array.isArray(data.indicators)
        ? data.indicators
        : [];

      indicators.forEach(item => {
        const li = document.createElement("li");

        li.textContent =
          typeof item === "string"
            ? item
            : item.description || item.name || "Warning sign";

        reasons.appendChild(li);
      });

      if (!reasons.children.length) {
        const li = document.createElement("li");

        li.textContent =
          "No configured warning pattern matched. This does not prove the content is safe.";

        reasons.appendChild(li);
      }
    }

    // Display safety recommendations
    if ($("safetyAdvice")) {
      const recommendations = Array.isArray(data.recommendations)
        ? data.recommendations
        : [];

      $("safetyAdvice").textContent =
        recommendations.join(" ") ||
        "Do not share passwords, OTPs or banking details with unknown sources.";
    }

    // Display additional extracted information
    const extra = $("aiExtraResult");

    if (extra) {
      const parts = [];

      if (data.extracted_text) {
        parts.push(
          "<strong>Extracted text:</strong><p>" +
          esc(data.extracted_text) +
          "</p>"
        );
      }

      if (data.decoded_text) {
        parts.push(
          "<strong>Decoded QR content:</strong><p>" +
          esc(data.decoded_text) +
          "</p>"
        );
      }

      if (
        Array.isArray(data.urls_found) &&
        data.urls_found.length
      ) {
        parts.push(
          "<strong>Links found:</strong><ul>" +
          data.urls_found.map(url =>
            "<li>" + esc(url) + "</li>"
          ).join("") +
          "</ul>"
        );
      }

      extra.innerHTML = parts.join("");
    }

    // Display analysis method
    if ($("analysisMethod")) {
      $("analysisMethod").textContent =
        "Analysis method: " +
        (data.method || "AI-assisted security rule analysis");
    }

    // Show result card
    if ($("result")) {
      $("result").classList.remove("hidden");

      $("result").scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    }
  }

  // Main analysis function
  async function analyze() {
    const button = $("unifiedAnalyzeBtn");
    const input = $("messageInput");
    const fileInput = $("evidenceInput");

    if (!button || !input || !fileInput) {
      status("Required checker elements are missing.", true);
      return;
    }

    const text = input.value.trim();
    const file = fileInput.files[0];

    // QR validation
    if (activeMode === "qr" && !file) {
      status("Please upload a QR-code image.", true);
      return;
    }

    // Message and URL validation
    if (activeMode !== "qr" && !text) {
      status(
        activeMode === "url"
          ? "Please enter a website URL."
          : "Please enter a suspicious message.",
        true
      );
      return;
    }

    // URL validation
    if (
      activeMode === "url" &&
      !/^https?:\/\/\S+/i.test(text)
    ) {
      status(
        "Enter a complete URL beginning with http:// or https://.",
        true
      );
      return;
    }

    // QR image validation
    if (activeMode === "qr" && file) {
      if (!file.type.startsWith("image/")) {
        status("Please select a valid image file.", true);
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        status("Image size must be below 5 MB.", true);
        return;
      }
    }

    button.disabled = true;

    if ($("result")) {
      $("result").classList.add("hidden");
    }

    status("Analyzing your submission. Please wait...");

    try {
      let data;

      // QR image analysis
      if (activeMode === "qr") {
        const form = new FormData();

        form.append("file", file);

        data = await request("/api/analyze/image", {
          method: "POST",
          body: form
        });
      }

      // Website URL analysis
      else if (activeMode === "url") {
        data = await request("/api/analyze/url", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            url: text
          })
        });
      }

     
// Suspicious message analysis
else {
  const language = $("messageLanguage")?.value || "en";

  data = await request("/api/analyze/message", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      text: text,
      language: language
    })
  });
}


      showResult(data);

      status("Analysis completed successfully.");

      await loadStats();

    } catch (error) {
      console.error("CyberSafe analysis error:", error);

      status(
        error.message +
        " Check that the backend is running at " + API,
        true
      );

    } finally {
      button.disabled = false;
    }
  }

  // Load dashboard statistics
  async function loadStats() {
    try {
      const data = await request("/api/stats");

      if ($("statScans")) {
        $("statScans").textContent = data.total_scans ?? 0;
      }

      if ($("statHigh")) {
        $("statHigh").textContent = data.high_risk ?? 0;
      }

      if ($("statAvg")) {
        $("statAvg").textContent =
          (data.average_risk ?? 0) + "/100";
      }

    } catch (error) {
      console.warn(
        "Statistics unavailable:",
        error.message
      );
    }
  }

  // Load and display saved scan history only when requested.
  async function loadHistory() {
    const list = $("historyList");
    const historyStatus = $("historyStatus");

    if (!list || !historyStatus) return;

    historyStatus.textContent = "Loading saved scans...";
    list.innerHTML = "";

    try {
      const data = await request("/api/history?limit=50");
      const records = Array.isArray(data) ? data : (data.history || []);

      if (!records.length) {
        historyStatus.textContent = "No previous scans have been saved yet.";
        return;
      }

      historyStatus.textContent =
        "Showing the latest " + records.length + " saved scans.";

      records.forEach(scan => {
        const score = Number(scan.risk_score) || 0;
        const risk = score >= 70 ? "High Risk" :
                     score >= 40 ? "Medium Risk" : "Low Risk";

        const riskClass = score >= 70 ? "history-risk-high" :
                          score >= 40 ? "history-risk-medium" :
                          "history-risk-low";

        const card = document.createElement("article");
        card.className = "history-record";

        const heading = document.createElement("h4");
        heading.textContent = "Scan #" + scan.id + " — " + risk;
        heading.className = riskClass;

        const meta = document.createElement("p");
        meta.textContent =
          (scan.kind || "Analysis") + " · " + score + "/100";

        const date = document.createElement("p");
        date.textContent = "Date: " + (scan.created_at || "Not available");

        const details = document.createElement("details");
        const summary = document.createElement("summary");
        summary.textContent = "View analysis details";

        const original = document.createElement("p");
        original.textContent = "Original input: " +
          (scan.original_input || "Not saved in older record");

        const reasons = document.createElement("p");
        const indicators = Array.isArray(scan.indicators)
          ? scan.indicators.map(item =>
              typeof item === "string"
                ? item
                : item.description || item.name || "Warning sign"
            )
          : [];

        reasons.textContent = "Reasons: " +
          (indicators.join("; ") || "No details saved");

        const advice = document.createElement("p");
        advice.textContent = "Recommendations: " +
          ((scan.recommendations || []).join(" ") || "No details saved");

        const method = document.createElement("p");
        method.textContent = "Analysis method: " +
          (scan.analysis_method || "Not recorded");

        details.append(summary, original, reasons, advice, method);
        card.append(heading, meta, date, details);
        list.appendChild(card);
      });

    } catch (error) {
      historyStatus.textContent =
        "Could not load history: " + error.message;
    }
  }

  // Initialize CyberSafe AI
  document.addEventListener("DOMContentLoaded", function () {

    // Tab buttons
    document.querySelectorAll("[data-ai-tab]").forEach(tab => {
      tab.addEventListener("click", function () {
        switchMode(tab.dataset.aiTab);
      });
    });

    // Analyze button
    const button = $("unifiedAnalyzeBtn");

    if (button) {
      button.addEventListener("click", analyze);
    }

    // QR image preview
    const file = $("evidenceInput");

    if (file) {
      file.addEventListener("change", function () {
        const preview = $("imagePreview");

        if (!preview) return;

        preview.innerHTML = "";

        const selected = file.files[0];

        if (selected) {
          const image = document.createElement("img");

          image.src = URL.createObjectURL(selected);
          image.alt = "Selected QR image preview";

          preview.appendChild(image);
          preview.classList.remove("hidden");
        } else {
          preview.classList.add("hidden");
        }
      });
    }

    // Default mode
    switchMode("message");

    // Backend connection check
    request("/health")
      .then(() => {
        status(
          "Backend connected. CyberSafe AI is ready."
        );
      })
      .catch(() => {
        status(
          "Backend not connected. Start FastAPI on port 8001.",
          true
        );
      });

    // Load statistics
    loadStats();  
    // Expand or collapse scan history
const historyToggle = $("historyToggle");
const historyContent = $("historyContent");

if (historyToggle && historyContent) {
    historyToggle.addEventListener("click", async function () {
        const isOpening = historyContent.hidden;

        historyContent.hidden = !isOpening;
        historyToggle.setAttribute("aria-expanded", String(isOpening));

        if ($("historyArrow")) {
            $("historyArrow").textContent = isOpening ? "⌃" : "⌄";
        }

        if (isOpening) {
            await loadHistory();
        }
    });
}
  });

})();
