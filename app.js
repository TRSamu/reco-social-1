(function () {
  var DEFAULT_CTA_URL = "https://go.freerewards.blog/click";
  var scriptEl = document.currentScript;
  var resolveRelative = function (file) {
    return scriptEl && scriptEl.src
      ? new URL("./" + file, scriptEl.src).href
      : "./" + file;
  };

  var LOCALE_DATA = {
    us: {
      numberLocale: "en-US",
      actions: ["to play games", "to watch videos", "for surveys", "for quizzes", "to test apps"],
      tickerTemplate: "{flag}<strong>{name}</strong> earned <span class=\"notif-amount\">{amount}</span> — instant",
      payouts: [
        { flag: "🇺🇸", name: "Alex M.", amount: "$18.50" },
        { flag: "🇺🇸", name: "Jordan B.", amount: "$12.30" },
        { flag: "🇺🇸", name: "Emily S.", amount: "$9.80" },
        { flag: "🇺🇸", name: "Tyler K.", amount: "$11.40" },
        { flag: "🇺🇸", name: "Madison W.", amount: "$10.55" },
        { flag: "🇺🇸", name: "Ethan R.", amount: "$16.80" },
        { flag: "🇺🇸", name: "Sophia C.", amount: "$15.75" },
        { flag: "🇺🇸", name: "Olivia P.", amount: "$12.95" }
      ]
    },
    gb: {
      numberLocale: "en-GB",
      actions: ["to play games", "to watch videos", "for surveys", "for quizzes", "to test apps"],
      tickerTemplate: "{flag}<strong>{name}</strong> earned <span class=\"notif-amount\">{amount}</span> — instant",
      payouts: [
        { flag: "🇬🇧", name: "Chloe R.", amount: "£14.50" },
        { flag: "🇬🇧", name: "Oliver T.", amount: "£9.80" },
        { flag: "🇬🇧", name: "Amelia W.", amount: "£7.90" },
        { flag: "🇬🇧", name: "Harry B.", amount: "£11.20" },
        { flag: "🇬🇧", name: "Isla M.", amount: "£8.65" },
        { flag: "🇬🇧", name: "George H.", amount: "£13.40" },
        { flag: "🇬🇧", name: "Poppy K.", amount: "£12.15" },
        { flag: "🇬🇧", name: "Jack S.", amount: "£10.30" }
      ]
    },
    it: {
      numberLocale: "it-IT",
      actions: ["per giocare", "per guardare video", "per i sondaggi", "per fare quiz", "per testare app"],
      tickerTemplate: "{flag}<strong>{name}</strong> ha guadagnato <span class=\"notif-amount\">{amount}</span> — subito",
      payouts: [
        { flag: "🇮🇹", name: "Luca M.", amount: "€16,50" },
        { flag: "🇮🇹", name: "Giulia R.", amount: "€12,30" },
        { flag: "🇮🇹", name: "Matteo B.", amount: "€9,80" },
        { flag: "🇮🇹", name: "Alessandro F.", amount: "€11,40" },
        { flag: "🇮🇹", name: "Elena S.", amount: "€10,55" },
        { flag: "🇮🇹", name: "Davide N.", amount: "€16,80" },
        { flag: "🇮🇹", name: "Sofia C.", amount: "€15,75" },
        { flag: "🇮🇹", name: "Martina D.", amount: "€12,95" }
      ]
    }
  };

  var localeKey = (document.body && document.body.getAttribute("data-locale")) || "us";
  var locale = LOCALE_DATA[localeKey] || LOCALE_DATA.us;

  // 1. Load CTA link from external editable file (cta-link.txt or fallback cta-link.md)
  var ctaMain = document.getElementById("ctaMain");

  function extractUrl(rawText) {
    var lines = rawText.split(/\r?\n/);
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line || line.charAt(0) === "#") continue;
      var mdMatch = line.match(/https?:\/\/[^\s)>\]]+/);
      if (mdMatch) {
        try {
          var parsed = new URL(mdMatch[0]);
          if (parsed.protocol === "http:" || parsed.protocol === "https:") {
            return parsed.href;
          }
        } catch (e) {}
      }
    }
    return DEFAULT_CTA_URL;
  }

  function applyCtaUrl(url) {
    if (ctaMain) ctaMain.href = url;
  }

  applyCtaUrl(DEFAULT_CTA_URL);

  function loadCtaFromFile(file) {
    return fetch(resolveRelative(file) + "?t=" + Date.now(), { cache: "no-store" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.text();
      })
      .then(function (text) {
        applyCtaUrl(extractUrl(text));
      });
  }

  if (typeof fetch === "function") {
    loadCtaFromFile("cta-link.txt").catch(function () {
      return loadCtaFromFile("cta-link.md").catch(function () {});
    });
  }

  // 2. Interactive rotating hero title
  var actionEl = document.getElementById("rotatingAction");
  var actionIndex = 0;

  if (actionEl && locale.actions.length > 1) {
    setInterval(function () {
      actionEl.classList.add("is-exiting");
      setTimeout(function () {
        actionIndex = (actionIndex + 1) % locale.actions.length;
        actionEl.textContent = locale.actions[actionIndex];
        actionEl.classList.remove("is-exiting");
        actionEl.classList.add("is-entering");
        void actionEl.offsetWidth;
        actionEl.classList.remove("is-entering");
      }, 300);
    }, 2300);
  }

  // 3. Top live payout ticker rotation
  var notifEl = document.getElementById("notif-msg");
  var notifIndex = 0;

  if (notifEl && locale.payouts.length > 1) {
    setInterval(function () {
      notifEl.classList.add("exit");
      setTimeout(function () {
        notifIndex = (notifIndex + 1) % locale.payouts.length;
        var item = locale.payouts[notifIndex];
        notifEl.innerHTML = locale.tickerTemplate
          .replace("{flag}", '<span class="notif-flag">' + item.flag + "</span>")
          .replace("{name}", item.name)
          .replace("{amount}", item.amount);
        notifEl.classList.remove("exit");
        notifEl.classList.add("enter");
        void notifEl.offsetWidth;
        notifEl.classList.remove("enter");
      }, 350);
    }, 3200);
  }

  // 4. Live active earners counter
  var liveEl = document.getElementById("liveCount");
  var count = 1845;

  if (liveEl) {
    setInterval(function () {
      var delta = Math.floor(Math.random() * 5) - 2;
      count = Math.max(1838, Math.min(1856, count + delta));
      liveEl.textContent = count.toLocaleString(locale.numberLocale);
    }, 2800);
  }

  // 5. Interactive payout method selector
  var payoutChips = document.querySelectorAll(".payout-chip");

  for (var k = 0; k < payoutChips.length; k++) {
    payoutChips[k].addEventListener("click", function () {
      for (var i = 0; i < payoutChips.length; i++) {
        payoutChips[i].classList.remove("is-active");
      }
      this.classList.add("is-active");
    });
  }
})();
