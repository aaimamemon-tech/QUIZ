<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Medbank Quizzes</title>
  <style>
    :root {
      --bg: #0f172a; --card: #1e293b; --border: #334155;
      --text: #f8fafc; --muted: #94a3b8; --accent: #38bdf8;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0; font-family: system-ui, -apple-system, sans-serif;
      background: var(--bg); color: var(--text); padding: 24px 16px 80px;
    }
    .wrap { max-width: 720px; margin: 0 auto; }
    h1 { margin: 0 0 6px; font-size: 28px; }
    .sub { color: var(--muted); margin: 0 0 24px; font-size: 14px; }
    .sync-box {
      background: var(--card); border: 1px solid var(--border); border-radius: 14px;
      padding: 16px; margin-bottom: 24px;
    }
    .sync-row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; }
    input {
      flex: 1; min-width: 180px; padding: 10px 12px; border-radius: 8px;
      border: 1px solid var(--border); background: #0f172a; color: var(--text);
      font-size: 14px;
    }
    button.primary {
      padding: 10px 16px; border-radius: 8px; border: none;
      background: var(--accent); color: #0f172a; font-weight: 700; cursor: pointer;
    }
    .grid { display: grid; gap: 12px; }
    .card {
      display: block; text-decoration: none; color: inherit;
      background: var(--card); border: 1px solid var(--border); border-radius: 14px;
      padding: 18px; transition: transform 0.12s ease, border-color 0.12s ease;
    }
    .card:hover { transform: translateY(-2px); border-color: var(--accent); }
    .card h2 { margin: 0 0 4px; font-size: 18px; }
    .card p { margin: 0; color: var(--muted); font-size: 14px; }
  </style>
</head>
<body>
  <div class="wrap">
    <h1>Medbank Quizzes</h1>
    <p class="sub">All chapters in one place with automatic cloud sync.</p>

    <div class="sync-box">
      <strong>Cloud Sync Code</strong>
      <div class="sub" style="margin:4px 0 0;">
        Enter the same secret code on your Mac and iPhone to keep all progress synced.
      </div>
      <div class="sync-row">
        <input id="codeInput" type="text" placeholder="e.g. medbank-secret-2026" />
        <button class="primary" id="saveCodeBtn">Save & Sync</button>
      </div>
    </div>

    <div class="grid" id="quizGrid"></div>
  </div>

  <script>
    window.MEDBANK_IS_HUB = true;

    // Add or edit your quiz files here (file name must match what you upload to GitHub)
    const QUIZZES = [
      { title: "Thorax", subtitle: "Practice & Exam Mode", file: "thorax.html" },
      { title: "Pulmonology (Ch 1–6)", subtitle: "Practice & Exam Mode", file: "pulmonology.html" },
      { title: "Surgery (Ch 1–7)", subtitle: "Metabolic Response to Injury & more", file: "surgery.html" }
    ];

    const grid = document.getElementById("quizGrid");
    QUIZZES.forEach(q => {
      const a = document.createElement("a");
      a.className = "card";
      a.href = q.file;
      a.innerHTML = `<h2>${q.title}</h2><p>${q.subtitle}</p>`;
      grid.appendChild(a);
    });

    const input = document.getElementById("codeInput");
    const btn = document.getElementById("saveCodeBtn");

    window.addEventListener("load", () => {
      if (window.MedbankSync) input.value = window.MedbankSync.getSyncCode();
    });

    btn.addEventListener("click", async () => {
      if (!window.MedbankSync) return;
      const ok = await window.MedbankSync.setSyncCode(input.value);
      btn.textContent = ok ? "Synced ✓" : "Enter a code";
      setTimeout(() => (btn.textContent = "Save & Sync"), 2000);
    });
  </script>
  <script type="module" src="./cloud-sync.js"></script>
</body>
</html>
