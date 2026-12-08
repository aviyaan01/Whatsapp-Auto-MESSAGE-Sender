// ==UserScript==
// @name         WhatsApp Web Auto Sender
// @namespace    https://github.com/YOUR-USERNAME/whatsapp-auto-sender
// @version      1.1.0
// @description  Open WhatsApp Web chat e custom text, count ar delay diye auto message pathan. Live sent counter shoho.
// @match        https://web.whatsapp.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
  "use strict";

  const MIN_DELAY_SEC = 2;              // WhatsApp spam detection kom korar jonno minimum gap
  const COUNT_KEY = "wa_auto_sent_total"; // browser e total count save rakhar key
  let running = false;

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // ---------- Counter (localStorage e save thake) ----------
  const loadCount = () => parseInt(localStorage.getItem(COUNT_KEY), 10) || 0;
  const saveCount = (n) => localStorage.setItem(COUNT_KEY, String(n));
  let sentTotal = loadCount();

  // ---------- WhatsApp elements ----------
  const getBox = () =>
    document.querySelector('footer div[contenteditable="true"]') ||
    document.querySelector('div[contenteditable="true"][data-tab="10"]');

  const getSendBtn = () => {
    const icon =
      document.querySelector('footer span[data-icon="send"]') ||
      document.querySelector('footer span[data-icon="wds-ic-send-filled"]');
    if (icon) return icon.closest("button") || icon.closest('[role="button"]');
    return document.querySelector('footer button[aria-label="Send"]');
  };

  async function sendOne(text) {
    const box = getBox();
    if (!box) throw new Error("Message box paoa jaini. Kono chat khola ache to?");

    box.focus();
    document.execCommand("selectAll", false, null);
    document.execCommand("delete", false, null);
    document.execCommand("insertText", false, text);
    box.dispatchEvent(new InputEvent("input", { bubbles: true }));

    await sleep(400);

    const btn = getSendBtn();
    if (btn) {
      btn.click();
    } else {
      const ev = { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true };
      box.dispatchEvent(new KeyboardEvent("keydown", ev));
      box.dispatchEvent(new KeyboardEvent("keyup", ev));
    }
  }

  // ---------- UI helpers ----------
  function el(tag, props = {}, styles = {}, children = []) {
    const e = document.createElement(tag);
    Object.assign(e, props);
    Object.assign(e.style, styles);
    children.forEach((c) => e.append(c));
    return e;
  }

  function buildPanel() {
    const inputStyle = {
      width: "100%", boxSizing: "border-box", padding: "6px 8px", margin: "3px 0 8px",
      border: "1px solid #ccc", borderRadius: "6px", fontSize: "13px",
      background: "#fff", color: "#111",
    };
    const labelStyle = { fontSize: "12px", color: "#333", fontWeight: "600" };
    const btnStyle = {
      flex: "1", padding: "8px", border: "none", borderRadius: "6px",
      color: "#fff", fontWeight: "600", cursor: "pointer", fontSize: "13px",
    };

    // ---- Counter box ----
    const counterNum = el("div", { textContent: String(sentTotal) }, {
      fontSize: "36px", fontWeight: "800", color: "#075e54", lineHeight: "1.1",
    });
    const counterLabel = el("div", { textContent: "Messages sent" }, {
      fontSize: "11px", color: "#555", textTransform: "uppercase", letterSpacing: "0.5px",
    });
    const resetBtn = el("button", { textContent: "Reset" }, {
      ...btnStyle, flex: "none", background: "#777", padding: "4px 10px", fontSize: "11px", marginTop: "4px",
    });
    const counterBox = el("div", {}, {
      textAlign: "center", background: "#e7f8ee", border: "1px solid #b9e8cb",
      borderRadius: "8px", padding: "8px", marginBottom: "10px",
    }, [counterLabel, counterNum, resetBtn]);

    const updateCounter = () => { counterNum.textContent = String(sentTotal); };

    // ---- Inputs ----
    const number = el("input", { type: "text", placeholder: "8801XXXXXXXXX (optional)" }, inputStyle);
    const openBtn = el("button", { textContent: "Open chat" }, { ...btnStyle, background: "#0a84ff", flex: "none", padding: "6px 10px", marginBottom: "8px" });
    const text = el("textarea", { rows: 2, value: "I Love You" }, { ...inputStyle, resize: "vertical" });
    const count = el("input", { type: "number", value: 10, min: 1 }, inputStyle);
    const delay = el("input", { type: "number", value: 4, min: MIN_DELAY_SEC, step: 0.5 }, inputStyle);
    const status = el("div", { textContent: "Ready" }, { fontSize: "12px", color: "#075e54", margin: "6px 0", minHeight: "16px" });
    const startBtn = el("button", { textContent: "Start" }, { ...btnStyle, background: "#25d366" });
    const stopBtn = el("button", { textContent: "Stop" }, { ...btnStyle, background: "#e53935" });

    const header = el("div", { textContent: "WA Auto Sender  (click = hide/show)" },
      { fontWeight: "700", fontSize: "13px", cursor: "pointer", marginBottom: "6px", color: "#075e54" });

    const body = el("div", {}, {}, [
      counterBox,
      el("div", { textContent: "Number (optional)" }, labelStyle), number, openBtn,
      el("div", { textContent: "Message" }, labelStyle), text,
      el("div", { textContent: "Koto bar" }, labelStyle), count,
      el("div", { textContent: `Gap (second, min ${MIN_DELAY_SEC})` }, labelStyle), delay,
      status,
      el("div", {}, { display: "flex", gap: "8px" }, [startBtn, stopBtn]),
    ]);

    const panel = el("div", {}, {
      position: "fixed", top: "70px", right: "20px", width: "250px", zIndex: "999999",
      background: "#fff", padding: "10px 12px", borderRadius: "10px",
      boxShadow: "0 4px 18px rgba(0,0,0,.3)", fontFamily: "Arial, sans-serif",
      maxHeight: "85vh", overflowY: "auto",
    }, [header, body]);

    // ---- Events ----
    header.onclick = () => { body.style.display = body.style.display === "none" ? "block" : "none"; };

    resetBtn.onclick = () => {
      if (running) { status.textContent = "Age Stop korun, tarpor Reset."; return; }
      sentTotal = 0;
      saveCount(0);
      updateCounter();
      status.textContent = "Counter reset hoyeche.";
    };

    openBtn.onclick = () => {
      const n = number.value.replace(/\D/g, "");
      if (!n) { status.textContent = "Number likhun (shudhu digit, country code shoho)."; return; }
      window.location.href = `https://web.whatsapp.com/send?phone=${n}`;
    };

    stopBtn.onclick = () => { running = false; status.textContent = "Stopping..."; };

    startBtn.onclick = async () => {
      if (running) return;
      const msg = text.value;
      const total = Math.max(1, parseInt(count.value, 10) || 1);
      const gap = Math.max(MIN_DELAY_SEC, parseFloat(delay.value) || MIN_DELAY_SEC) * 1000;
      if (!msg.trim()) { status.textContent = "Message khali!"; return; }

      running = true;
      startBtn.disabled = true;
      startBtn.style.opacity = "0.6";
      let sessionSent = 0;

      try {
        for (let i = 1; i <= total && running; i++) {
          await sendOne(msg);

          // send successful -> count barao
          sessionSent++;
          sentTotal++;
          saveCount(sentTotal);
          updateCounter();
          status.textContent = `Sent ${sessionSent}/${total}`;

          if (i < total && running) await sleep(gap);
        }
        status.textContent = running
          ? `Sesh! Ei bar ${sessionSent} ta pathano hoyeche.`
          : `Stopped. Ei bar ${sessionSent} ta pathano hoyeche.`;
      } catch (err) {
        status.textContent = "Error: " + err.message;
        console.error(err);
      } finally {
        running = false;
        startBtn.disabled = false;
        startBtn.style.opacity = "1";
      }
    };

    return panel;
  }

  // WhatsApp load hoye gele panel dekhao (ekbar-i)
  const wait = setInterval(() => {
    if (document.body && document.querySelector("#app") && !document.getElementById("wa-auto-sender-panel")) {
      clearInterval(wait);
      const panel = buildPanel();
      panel.id = "wa-auto-sender-panel";
      document.body.append(panel);
    }
  }, 1000);
})();