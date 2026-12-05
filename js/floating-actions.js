/**
 * Gaming Hub — Left-Bottom Vertical Floating Actions & Basic Demo Chatbot (Vanilla JS)
 *
 * CONFIGURATION PLACEHOLDERS:
 * Update the values below once verified official channels are ready.
 * Leave empty ('') while unconfigured so no fake contact numbers or URLs are used.
 */
(function () {
  'use strict';

  var FLOATING_CONFIG = {
    // Example: '919311004578' (digits with country code, no '+' or spaces)
    WHATSAPP_NUMBER: '',
    // Example: 'https://www.instagram.com/your_official_handle/'
    INSTAGRAM_URL: ''
  };

  var toastEl = document.getElementById('ghToast');
  var toastTimer = null;

  function showNoticeToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.hidden = true;
    }, 4000);
  }

  /* ------------------------------------------------------------------------
     WhatsApp & Instagram Configurable Placeholder Actions
     ------------------------------------------------------------------------ */
  var whatsappBtn = document.getElementById('leftWhatsappBtn');
  var instagramBtn = document.getElementById('leftInstagramBtn');

  if (whatsappBtn) {
    var attrWa = (whatsappBtn.getAttribute('data-whatsapp-number') || '').trim();
    var rawWa = attrWa || FLOATING_CONFIG.WHATSAPP_NUMBER;
    var cleanWa = String(rawWa || '').replace(/[^\d]/g, '');

    if (cleanWa !== '') {
      whatsappBtn.setAttribute('href', 'https://wa.me/' + cleanWa);
      whatsappBtn.setAttribute('target', '_blank');
      whatsappBtn.setAttribute('rel', 'noopener noreferrer');
      whatsappBtn.setAttribute('title', 'Chat on WhatsApp');
    } else {
      whatsappBtn.addEventListener('click', function (e) {
        e.preventDefault();
        showNoticeToast('WhatsApp number is a configurable placeholder. Set WHATSAPP_NUMBER in js/floating-actions.js to enable.');
      });
    }
  }

  if (instagramBtn) {
    var attrIg = (instagramBtn.getAttribute('data-instagram-url') || '').trim();
    var igUrl = attrIg || String(FLOATING_CONFIG.INSTAGRAM_URL || '').trim();

    if (/^https?:\/\//i.test(igUrl)) {
      instagramBtn.setAttribute('href', igUrl);
      instagramBtn.setAttribute('target', '_blank');
      instagramBtn.setAttribute('rel', 'noopener noreferrer');
      instagramBtn.setAttribute('title', 'Visit Instagram');
    } else {
      instagramBtn.addEventListener('click', function (e) {
        e.preventDefault();
        showNoticeToast('Instagram profile is a configurable placeholder. Set INSTAGRAM_URL in js/floating-actions.js to enable.');
      });
    }
  }

  /* ------------------------------------------------------------------------
     Compact Frontend-Only Demo Chatbot
     ------------------------------------------------------------------------ */
  var chatbotBtn = document.getElementById('leftChatbotBtn');
  var chatbotWindow = document.getElementById('ghChatbotWindow');
  var chatbotCloseBtn = document.getElementById('chatbotCloseBtn');
  var chatbotMessages = document.getElementById('chatbotMessages');
  var chatbotForm = document.getElementById('ghChatbotForm');
  var chatbotInput = document.getElementById('chatbotInput');
  var quickChips = Array.from(document.querySelectorAll('.gh-chat-chip'));

  if (!chatbotBtn || !chatbotWindow || !chatbotMessages || !chatbotForm || !chatbotInput) {
    return;
  }

  function appendMessage(role, text, linkLabel, linkHref) {
    var msgEl = document.createElement('div');
    msgEl.className = 'gh-chat-msg ' + (role === 'user' ? 'gh-chat-msg--user' : 'gh-chat-msg--bot');
    msgEl.appendChild(document.createTextNode(text));

    if (linkLabel && linkHref) {
      msgEl.appendChild(document.createTextNode(' '));
      var link = document.createElement('a');
      link.href = linkHref;
      link.textContent = linkLabel;
      msgEl.appendChild(link);
    }

    chatbotMessages.appendChild(msgEl);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  function getPredefinedReply(query) {
    var q = (query || '').toLowerCase().trim();

    if (/(game|genre|action|adventure|racing|sport|battle royale|strategy|catalog|play)/.test(q)) {
      return {
        text: 'Gaming Hub curates titles across 6 core genres: Action, Adventure, Racing, Sports, Battle Royale, and Strategy (including Vanguard Protocol, Obsidian Rift, Apex Circuit GT, Cyber Pitch 26, Drop-Zone Zero, and Orbital Command).',
        linkLabel: 'Browse Games Directory',
        linkHref: 'games.html'
      };
    }

    if (/(communit|squad|group|guild|club|team|join|member)/.test(q)) {
      return {
        text: 'You can explore genre-focused groups like Vanguard Tactical Collective and Apex Telemetry Motorsport Club, review our code of conduct, and submit a community joining request.',
        linkLabel: 'Open Communities Page',
        linkHref: 'communities.html#join-community'
      };
    }

    if (/(tournament|bracket|cup|event|compete|register|schedule|leaderboard|rank)/.test(q)) {
      return {
        text: 'Upcoming brackets include Neon Breach Open Cup (Dec 14), Midnight Apex Endurance (Dec 20), and Horizon Drop-Zone Series (Dec 27), with check-ins 45 minutes before match lock.',
        linkLabel: 'View Tournaments & Registration',
        linkHref: 'tournaments.html#register-tournament'
      };
    }

    if (/(contact|phone|call|email|mail|support|help|desk|reach|number)/.test(q)) {
      return {
        text: 'Reach the Gaming Hub coordination desk by phone at 9311004578 or email at gaming24@gmail.com, or use our enquiry form.',
        linkLabel: 'Go to Contact Us',
        linkHref: 'contact.html'
      };
    }

    if (/(blog|guide|news|review|case study|about)/.test(q)) {
      return {
        text: 'Check our Gaming Blog for tactical rotations, sim telemetry guides, and hardware reviews, or read our illustrative Community Case Studies.',
        linkLabel: 'Read Gaming Blog',
        linkHref: 'blog.html'
      };
    }

    if (/^(hi|hello|hey|yo|sup|greetings)\b/.test(q)) {
      return {
        text: 'Hello! This is a basic demo chatbot with predefined replies. Ask me about Games, Communities, Tournaments, or Contact info!',
        linkLabel: '',
        linkHref: ''
      };
    }

    return {
      text: 'This is a basic demo chatbot with predefined responses (not AI-powered). Try asking about "games", "communities", "tournaments", or "contact"!',
      linkLabel: 'Visit Contact Us',
      linkHref: 'contact.html'
    };
  }

  function openChatbot() {
    chatbotWindow.hidden = false;
    chatbotBtn.classList.add('is-active');
    chatbotBtn.setAttribute('aria-expanded', 'true');
    window.requestAnimationFrame(function () {
      chatbotInput.focus();
    });
  }

  function closeChatbot() {
    chatbotWindow.hidden = true;
    chatbotBtn.classList.remove('is-active');
    chatbotBtn.setAttribute('aria-expanded', 'false');
  }

  function handleUserQuery(text) {
    var trimmed = (text || '').trim();
    if (!trimmed) return;
    appendMessage('user', trimmed);
    var reply = getPredefinedReply(trimmed);
    window.setTimeout(function () {
      appendMessage('bot', reply.text, reply.linkLabel, reply.linkHref);
    }, 180);
  }

  chatbotBtn.addEventListener('click', function () {
    if (chatbotWindow.hidden) {
      openChatbot();
    } else {
      closeChatbot();
    }
  });

  chatbotCloseBtn.addEventListener('click', function () {
    closeChatbot();
    chatbotBtn.focus();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !chatbotWindow.hidden) {
      closeChatbot();
      chatbotBtn.focus();
    }
  });

  chatbotForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var value = chatbotInput.value;
    if (!value.trim()) return;
    chatbotInput.value = '';
    handleUserQuery(value);
  });

  quickChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var prompt = chip.getAttribute('data-chat-prompt') || chip.textContent;
      handleUserQuery(prompt);
    });
  });
})();
