(function () {
  /* =========================================================================
     NEWSLETTER CONFIGURATION (Single spot to update once Beehiiv is live)
     1. NEWSLETTER_URL: Full Beehiiv subscribe page URL (used by all
        "Newsletter" nav buttons & "Click here for our newsletter" buttons).
        Leave "" to fall back to the on-page #newsletter section.
     2. NEWSLETTER_ACTION_URL: Optional POST endpoint for the inline sign-up
        forms. Leave "" to fall back to mailto:richmindsetdevelopment@gmail.com.
     ========================================================================= */
  var NEWSLETTER_URL = "https://richmindsetletter.beehiiv.com/subscribe";
  var NEWSLETTER_ACTION_URL = "";
  var FALLBACK_EMAIL = "richmindsetdevelopment@gmail.com";

  // Wire all [data-newsletter-link] buttons/links to NEWSLETTER_URL (or #newsletter)
  var nlLinks = document.querySelectorAll("[data-newsletter-link]");
  nlLinks.forEach(function (link) {
    if (NEWSLETTER_URL) {
      link.setAttribute("href", NEWSLETTER_URL);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener");
    } else {
      link.setAttribute("href", "#newsletter");
    }
  });

  // Mobile menu toggle
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Click-to-load privacy-friendly YouTube embeds
  function mountYouTubeIframe(container, videoId, title) {
    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(videoId) + "?autoplay=1&rel=0";
    iframe.title = title || "Rich Mindset Development video";
    iframe.loading = "lazy";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    container.innerHTML = "";
    container.appendChild(iframe);
  }

  document.querySelectorAll(".video-facade").forEach(function (facade) {
    facade.addEventListener("click", function () {
      var vid = facade.getAttribute("data-video-id");
      var title = facade.getAttribute("data-video-title");
      if (vid && !facade.querySelector("iframe")) {
        mountYouTubeIframe(facade, vid, title);
      }
    });
  });

  // Video Hub playlist switcher
  var hubPlayer = document.getElementById("hub-player");
  var hubTitle = document.getElementById("hub-title");
  var hubDesc = document.getElementById("hub-desc");
  var epButtons = document.querySelectorAll(".ep-item");

  function selectEpisode(btn, autoplay) {
    epButtons.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    var id = btn.getAttribute("data-ep-id");
    var poster = btn.getAttribute("data-ep-poster");
    var tag = btn.getAttribute("data-ep-tag");
    var title = btn.getAttribute("data-ep-title");
    var desc = btn.getAttribute("data-ep-desc");

    if (hubTitle) hubTitle.textContent = title;
    if (hubDesc) hubDesc.textContent = desc;
    if (hubPlayer) {
      hubPlayer.setAttribute("data-video-id", id);
      hubPlayer.setAttribute("data-video-title", title);
      if (autoplay) {
        mountYouTubeIframe(hubPlayer, id, title);
      } else {
        hubPlayer.innerHTML =
          '<img id="hub-poster" src="' + poster + '" alt="' + title.replace(/"/g, "&quot;") + '" width="1280" height="720">' +
          '<button class="play-btn play-btn-lg" type="button" aria-label="Play video: ' + title.replace(/"/g, "&quot;") + '">' +
          '<svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true"><path fill="currentColor" d="M8 5.14v14l11-7-11-7z"/></svg></button>';
      }
    }
  }

  epButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectEpisode(btn, true);
    });
  });

  // Mindset Library topic filter pills
  var filterPills = document.querySelectorAll(".filter-pill");
  var libCards = document.querySelectorAll(".lib-card");
  filterPills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      var target = pill.getAttribute("data-filter");
      filterPills.forEach(function (p) {
        var active = p === pill;
        p.classList.toggle("active", active);
        p.setAttribute("aria-selected", active ? "true" : "false");
      });
      libCards.forEach(function (card) {
        var match = target === "all" || card.getAttribute("data-pillar") === target;
        card.hidden = !match;
      });
    });
  });

  // Jump from Library cards directly into matching video in Video Hub
  document.querySelectorAll("[data-jump-video]").forEach(function (link) {
    link.addEventListener("click", function () {
      var vid = link.getAttribute("data-jump-video");
      var match = document.querySelector('.ep-item[data-ep-id="' + vid + '"]');
      if (match) selectEpisode(match, false);
    });
  });

  // Interactive A.G.E. Self-Check Quiz
  var quizForm = document.getElementById("age-quiz-form");
  var quizResult = document.getElementById("quiz-result");
  var quizError = document.getElementById("quiz-error");
  var quizRetake = document.getElementById("quiz-retake");

  if (quizForm && quizResult) {
    quizForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var vals = [];
      for (var i = 1; i <= 6; i++) {
        var checked = quizForm.querySelector('input[name="q' + i + '"]:checked');
        if (!checked) {
          if (quizError) quizError.textContent = "Please answer all 6 questions to see your A.G.E. snapshot.";
          return;
        }
        vals.push(Number(checked.value));
      }
      if (quizError) quizError.textContent = "";

      var scores = [
        { name: "Attitude", score: vals[0] + vals[1], tip: "Start by guarding the first hour of your morning and catching negative self-talk early." },
        { name: "Gratitude", score: vals[2] + vals[3], tip: "Build a short daily appreciation habit to crowd out worry when pressure rises." },
        { name: "Expectations", score: vals[4] + vals[5], tip: "Write down clear expectations for the next 12 months and match one daily action to them." }
      ];
      var sorted = scores.slice().sort(function (a, b) { return a.score - b.score; });
      var focus = sorted[0];
      var strongest = sorted[2];

      var headline = document.getElementById("quiz-headline");
      var summary = document.getElementById("quiz-summary");
      var bars = document.getElementById("quiz-bars");

      if (headline) headline.textContent = "Biggest Opportunity: " + focus.name;
      if (summary) {
        summary.textContent =
          "Your strongest pillar right now is " + strongest.name + " (" + strongest.score + "/10). " +
          "Focusing next on " + focus.name + " (" + focus.score + "/10) can create your quickest shift: " + focus.tip;
      }
      if (bars) {
        bars.innerHTML = scores.map(function (s) {
          var pct = Math.round((s.score / 10) * 100);
          return (
            '<div class="score-row">' +
            '<div class="score-row-head"><span>' + s.name + "</span><span>" + s.score + " / 10</span></div>" +
            '<div class="score-track"><div class="score-fill" style="width:' + pct + '%"></div></div>' +
            "</div>"
          );
        }).join("");
      }

      quizForm.hidden = true;
      quizResult.hidden = false;
    });

    if (quizRetake) {
      quizRetake.addEventListener("click", function () {
        quizForm.reset();
        quizResult.hidden = true;
        quizForm.hidden = false;
      });
    }
  }

  // Newsletter Forms (uses NEWSLETTER_ACTION_URL if configured, else mailto fallback)
  document.querySelectorAll("[data-newsletter-form]").forEach(function (nlForm) {
    nlForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = nlForm.querySelector(".nl-status");
      var firstName = (nlForm.elements.firstName && nlForm.elements.firstName.value || "").trim();
      var email = (nlForm.elements.email && nlForm.elements.email.value || "").trim();

      if (!firstName || !email || email.indexOf("@") < 1 || email.indexOf(".") < 3) {
        if (status) {
          status.style.color = "#d9534f";
          status.textContent = "Please enter your first name and a valid email address.";
        }
        return;
      }

      if (NEWSLETTER_ACTION_URL) {
        if (status) {
          status.style.color = "";
          status.textContent = "Subscribing...";
        }
        fetch(NEWSLETTER_ACTION_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ firstName: firstName, email: email })
        }).then(function () {
          if (status) status.textContent = "Thanks, " + firstName + "! Check your inbox to confirm.";
          nlForm.reset();
        }).catch(function () {
          if (status) status.textContent = "Something went wrong. Please try again or email " + FALLBACK_EMAIL + ".";
        });
      } else {
        if (status) {
          status.style.color = "";
          status.textContent = "Opening your email app to confirm your sign-up...";
        }
        var subject = "Newsletter sign-up";
        var body = "Please add me to The Rich Mindset Letter.\n\nFirst name: " + firstName + "\nEmail: " + email;
        if (NEWSLETTER_URL) { var em = nlForm.querySelector('input[type="email"]'); window.open(NEWSLETTER_URL + (em && em.value ? "?email=" + encodeURIComponent(em.value.trim()) : ""), "_blank", "noopener"); } else { window.location.href = "mailto:" + FALLBACK_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body); }
      }
    });
  });

  // Consultation Inquiry Form
  var form = document.getElementById("inquiry-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = document.getElementById("form-status");
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var phone = form.elements.phone.value.trim();
      var topic = form.elements.topic.value;
      var message = form.elements.message.value.trim();
      if (!name || !email || email.indexOf("@") < 1) {
        status.textContent = "Please enter your name and a valid email address.";
        status.style.color = "#b23b3b";
        return;
      }
      var subject = topic + " - " + name;
      var body = "Name: " + name + "\nEmail: " + email + (phone ? "\nPhone: " + phone : "") + "\nInterested in: " + topic + "\n\n" + message;
      status.style.color = "";
      status.textContent = "Opening your email app...";
      window.location.href = "mailto:" + form.getAttribute("data-to") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }
})();
