'use strict';

// AnswerDesk AI is a frontend-only prototype. All content below is fictional demo data.
const documents = [
  { id: 'doc-courses', name: 'Coding Course Brochure.pdf', category: 'Courses & fees', type: 'PDF', status: 'Sample document', section: 'Courses offered', excerpt: 'Our illustrative course catalogue includes Web Development, Java Programming, Python Programming, and Data Structures & Algorithms. Course availability and details in this prototype are examples only.' },
  { id: 'doc-fees', name: 'Course Fees & Payment Guide.pdf', category: 'Courses & fees', type: 'PDF', status: 'Sample document', section: 'Web Development course fees', excerpt: 'Demo fee: ₹15,000 for the Web Development course. This fictional amount is used to demonstrate how a source-backed answer might appear; it is not a real institute price.' },
  { id: 'doc-admissions', name: 'Admission Policy.pdf', category: 'Admissions', type: 'PDF', status: 'Sample document', section: 'Admission requirements', excerpt: 'Illustrative admissions process: review course details, submit an enquiry, discuss eligibility with the institute, and confirm the next available batch with staff. This is not an official admissions policy.' },
  { id: 'doc-schedule', name: 'Class Schedule.txt', category: 'Schedules', type: 'TXT', status: 'Sample document', section: 'Class timings', excerpt: 'Demo schedule: weekday evening and weekend batch options may be available in this fictional example. Ask institute staff to confirm real batch timings.' },
  { id: 'doc-eligibility', name: 'Eligibility & Prerequisites.pdf', category: 'Eligibility', type: 'PDF', status: 'Sample document', section: 'Eligibility guidelines', excerpt: 'The sample institute welcomes beginners for introductory programming courses. Some advanced topics may benefit from basic computer familiarity. Actual prerequisites would need confirmation by the institute.' }
];

const answers = [
  { id: 'a-courses', patterns: [/what.*courses?.*(offer|available|teach)/i, /courses?.*(offer|available|teach)/i, /which courses/i, /coding courses/i, /what can i study/i], question: 'What coding courses do you offer?', answer: 'The sample institute catalogue includes Web Development, Java Programming, Python Programming, and Data Structures & Algorithms. These are illustrative course options for the prototype.', sourceId: 'doc-courses', sourceSection: 'Courses offered', category: 'Courses' },
  { id: 'a-fees', patterns: [/(fee|fees|cost|price|tuition|pay).*(web|course|class|program)/i, /(web|course|class|program).*(fee|fees|cost|price|tuition)/i, /how much/i, /₹|rupee/i], question: 'What is the fee for the Web Development course?', answer: 'The illustrative fee for the Web Development course is ₹15,000. This is fictional sample data, not an actual institute price. Please confirm real fees with institute staff.', sourceId: 'doc-fees', sourceSection: 'Web Development course fees', category: 'Fees' },
  { id: 'a-duration', patterns: [/duration/i, /how long/i, /how many months/i, /course length/i, /when.*course.*finish/i], question: 'What is the course duration?', answer: 'A confirmed course duration is not included in this demo knowledge base. Please contact institute staff for the current duration and batch schedule.', sourceId: null, sourceSection: null, category: 'Schedule', unanswered: true },
  { id: 'a-admissions', patterns: [/admission/i, /enrol|enroll|registration/i, /how.*join/i, /apply/i, /admission requirements/i], question: 'What are the admission requirements?', answer: 'The sample process is to review the course, submit an enquiry, discuss eligibility with the institute, and confirm the next batch with staff. The actual requirements need to be confirmed by the institute.', sourceId: 'doc-admissions', sourceSection: 'Admission requirements', category: 'Admissions' },
  { id: 'a-schedule', patterns: [/schedule/i, /class time/i, /timing/i, /weekend/i, /weekday/i, /batch/i], question: 'What is the class schedule?', answer: 'The sample schedule mentions possible weekday evening and weekend batches, but exact timings are not specified. Please ask institute staff to confirm current availability.', sourceId: 'doc-schedule', sourceSection: 'Class timings', category: 'Schedules' },
  { id: 'a-eligibility', patterns: [/eligib|prerequisite|beginner|prior knowledge|qualification/i, /do i need.*experience/i], question: 'What are the admission requirements?', answer: 'The sample eligibility guide says introductory programming courses are intended to be approachable for beginners. Advanced topics may benefit from basic computer familiarity. Confirm the requirements for your chosen course with staff.', sourceId: 'doc-eligibility', sourceSection: 'Eligibility guidelines', category: 'Eligibility' },
  { id: 'a-python', patterns: [/python/i], question: 'Do you offer Python classes?', answer: 'Python Programming appears in the sample course catalogue. This prototype does not contain a verified syllabus or current batch dates, so please confirm those details with institute staff.', sourceId: 'doc-courses', sourceSection: 'Courses offered', category: 'Courses' },
  { id: 'a-java', patterns: [/java/i], question: 'Do you offer Java classes?', answer: 'Java Programming appears in the sample course catalogue. Course dates and syllabus details are not verified in this demo; please check with institute staff.', sourceId: 'doc-courses', sourceSection: 'Courses offered', category: 'Courses' },
  { id: 'a-contact', patterns: [/contact|phone number|email|call someone|talk to (a person|staff|someone)/i], question: 'How can I contact the institute?', answer: 'Contact details are not included in the sample documents. Please use the institute’s official website or contact channel to reach staff. The prototype does not provide a real contact number or email.', sourceId: null, sourceSection: null, category: 'General', unanswered: true }
];

const seedQueries = [
  { id: 'q01', question: 'What is the fee for the Web Development course?', status: 'answered', category: 'Fees', answerId: 'a-fees', age: '2 min ago' },
  { id: 'q02', question: 'What are the admission requirements?', status: 'answered', category: 'Admissions', answerId: 'a-admissions', age: '18 min ago' },
  { id: 'q03', question: 'Is there a scholarship available?', status: 'unanswered', category: 'Fees', answerId: null, age: '32 min ago' },
  { id: 'q04', question: 'What is the weekend class schedule?', status: 'answered', category: 'Schedules', answerId: 'a-schedule', age: '1 hr ago' },
  { id: 'q05', question: 'What is the course duration?', status: 'unanswered', category: 'Courses', answerId: null, age: '2 hrs ago' },
  { id: 'q06', question: 'Do I need prior coding experience?', status: 'answered', category: 'Eligibility', answerId: 'a-eligibility', age: '3 hrs ago' },
  { id: 'q07', question: 'Can I get a refund after joining?', status: 'unanswered', category: 'Admissions', answerId: null, age: '4 hrs ago' },
  { id: 'q08', question: 'Do you offer Python classes?', status: 'answered', category: 'Courses', answerId: 'a-python', age: '5 hrs ago' },
  { id: 'q09', question: 'Are online classes available?', status: 'unanswered', category: 'Schedules', answerId: null, age: 'Yesterday' },
  { id: 'q10', question: 'How can I contact the institute?', status: 'unanswered', category: 'General', answerId: null, age: 'Yesterday' },
  { id: 'q11', question: 'Do you offer Java classes?', status: 'answered', category: 'Courses', answerId: 'a-java', age: 'Yesterday' },
  { id: 'q12', question: 'Is a laptop required for classes?', status: 'unanswered', category: 'Eligibility', answerId: null, age: 'Yesterday' },
  { id: 'q13', question: 'Which programming courses are available?', status: 'answered', category: 'Courses', answerId: 'a-courses', age: 'Yesterday' },
  { id: 'q14', question: 'Can a beginner learn Python here?', status: 'answered', category: 'Eligibility', answerId: 'a-python', age: '2 days ago' },
  { id: 'q15', question: 'How do I enrol in a course?', status: 'answered', category: 'Admissions', answerId: 'a-admissions', age: '2 days ago' },
  { id: 'q16', question: 'What is the Java course about?', status: 'answered', category: 'Courses', answerId: 'a-java', age: '2 days ago' },
  { id: 'q17', question: 'Where can I find course fees?', status: 'answered', category: 'Fees', answerId: 'a-fees', age: '3 days ago' },
  { id: 'q18', question: 'Are weekend batches mentioned?', status: 'answered', category: 'Schedules', answerId: 'a-schedule', age: '3 days ago' },
  { id: 'q19', question: 'Is coding experience needed for beginners?', status: 'answered', category: 'Eligibility', answerId: 'a-eligibility', age: '3 days ago' },
  { id: 'q20', question: 'What topics are in the course catalogue?', status: 'answered', category: 'Courses', answerId: 'a-courses', age: '4 days ago' },
  { id: 'q21', question: 'Can I ask about admission steps?', status: 'answered', category: 'Admissions', answerId: 'a-admissions', age: '4 days ago' },
  { id: 'q22', question: 'Is Python listed in the catalogue?', status: 'answered', category: 'Courses', answerId: 'a-python', age: '5 days ago' },
  { id: 'q23', question: 'Does the sample brochure list Java?', status: 'answered', category: 'Courses', answerId: 'a-java', age: '5 days ago' },
  { id: 'q24', question: 'Where is the schedule information?', status: 'answered', category: 'Schedules', answerId: 'a-schedule', age: '6 days ago' }
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const state = { currentView: 'chat', chatMessages: [], selectedQueryId: null, queryFilter: 'all', lastFocusedElement: null, toastTimer: null };

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}
function getAnswer(question) {
  const clean = question.trim();
  if (!clean) return null;
  const answer = answers.find((item) => item.patterns.some((pattern) => pattern.test(clean)));
  return answer || { id: 'a-fallback', answer: "I couldn't find this information in the available demo documents. Please contact institute staff to confirm. I don't want to guess at an answer.", sourceId: null, sourceSection: null, category: 'Unanswered', unanswered: true };
}
function findDocument(id) { return documents.find((doc) => doc.id === id) || null; }
function findAnswer(id) { return answers.find((answer) => answer.id === id) || null; }
function statusBadge(status) {
  const label = status === 'answered' ? 'Answered' : 'Unanswered';
  return `<span class="status-badge ${status}"><span class="status-dot ${status === 'answered' ? 'green-dot' : 'amber-dot'}"></span>${label}</span>`;
}
function navigate(view) {
  const target = $(`[data-view-panel="${view}"]`);
  if (!target) return;
  state.currentView = view;
  $$('[data-view-panel]').forEach((panel) => { panel.hidden = panel.dataset.viewPanel !== view; panel.classList.toggle('active-view', panel.dataset.viewPanel === view); });
  $$('[data-view]').forEach((button) => {
    const active = button.dataset.view === view;
    button.classList.toggle('active', active);
    if (button.classList.contains('nav-item')) {
      if (active) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    }
  });
  $('#mobile-nav').hidden = true;
  $('#mobile-menu-button').setAttribute('aria-expanded', 'false');
  $('#mobile-menu-button').setAttribute('aria-label', 'Open navigation');
  window.location.hash = view;
  if (view === 'chat') setTimeout(() => $('#chat-input').focus({ preventScroll: true }), 0);
  if (view === 'queries' && !state.selectedQueryId) selectQuery(seedQueries.find((query) => query.status === 'unanswered')?.id || seedQueries[0].id, false);
}
function openSourceModal(sourceId, sectionOverride) {
  const doc = findDocument(sourceId);
  if (!doc) { showToast('No source document is available for this demo answer.'); return; }
  state.lastFocusedElement = document.activeElement;
  $('#modal-document-name').textContent = doc.name;
  $('#modal-section-name').textContent = sectionOverride || doc.section;
  $('#modal-excerpt').textContent = doc.excerpt;
  $('#modal-title').textContent = 'Source details';
  $('#source-modal').hidden = false;
  document.body.style.overflow = 'hidden';
  $('#modal-close').focus();
}
function closeSourceModal() {
  $('#source-modal').hidden = true;
  document.body.style.overflow = '';
  if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') state.lastFocusedElement.focus();
}
function showToast(message) {
  const toast = $('#toast'); toast.textContent = message; toast.hidden = false;
  clearTimeout(state.toastTimer); state.toastTimer = setTimeout(() => { toast.hidden = true; }, 3200);
}
function renderMessage(message, isUser) {
  const row = document.createElement('div'); row.className = isUser ? 'message-row user-message' : 'message-row';
  const escaped = escapeHTML(message.text).replace(/\n/g, '<br>');
  const time = isUser ? 'You' : 'Just now';
  const source = !isUser && message.sourceId && findDocument(message.sourceId)
    ? `<button class="source-chip" type="button" data-source-id="${escapeHTML(message.sourceId)}" data-source-section="${escapeHTML(message.sourceSection || '')}"><span aria-hidden="true">▤</span> View source · ${escapeHTML(findDocument(message.sourceId).name)}</button>` : '';
  const disclaimer = !isUser ? '<div class="message-disclaimer">Simulated demo response · Not generated by real AI.</div>' : '';
  row.innerHTML = `${isUser ? '' : '<div class="bot-avatar" aria-hidden="true">✦</div>'}<div class="message-content"><div class="message-meta"><strong>${isUser ? 'You' : 'AnswerDesk AI'}</strong><span>${time}</span></div><div class="message-bubble ${isUser ? 'user-bubble' : 'bot-bubble'}">${escaped}${source}${disclaimer}</div></div>`;
  $('#messages').append(row); $('#messages').scrollTop = $('#messages').scrollHeight;
}
function submitQuestion(rawQuestion) {
  const question = rawQuestion.trim();
  const error = $('#chat-error');
  if (!question) { error.textContent = 'Please enter a question or choose one of the suggestions.'; error.hidden = false; $('#chat-input').focus(); return; }
  error.hidden = true; error.textContent = '';
  if (question.length > 300) { error.textContent = 'Please keep your question under 300 characters.'; error.hidden = false; return; }
  renderMessage({ text: question }, true);
  state.chatMessages.push({ text: question, user: true });
  $('#chat-input').value = ''; $('#char-count').textContent = '0 / 300'; $('#chat-input').style.height = 'auto';
  const typing = document.createElement('div'); typing.className = 'message-status'; typing.id = 'typing-status'; typing.innerHTML = 'Preparing demo answer <span class="typing-dots" aria-label="Loading"><i></i><i></i><i></i></span>';
  $('#messages').append(typing); $('#messages').scrollTop = $('#messages').scrollHeight; $('#chat-form').querySelector('button[type="submit"]').disabled = true;
  window.setTimeout(() => {
    typing.remove();
    const match = getAnswer(question);
    const response = match ? { text: match.answer, sourceId: match.sourceId, sourceSection: match.sourceSection } : { text: 'Something went wrong while looking up this demo answer. Please try again.', sourceId: null };
    renderMessage(response, false); state.chatMessages.push({ ...response, user: false });
    $('#chat-form').querySelector('button[type="submit"]').disabled = false; $('#chat-input').focus({ preventScroll: true });
  }, 380);
}
function clearChat() {
  state.chatMessages = [];
  $('#messages').innerHTML = '<div class="welcome-message"><div class="bot-avatar" aria-hidden="true">✦</div><div class="message-content"><div class="message-meta"><strong>AnswerDesk AI</strong><span>Just now</span></div><div class="message-bubble bot-bubble">I can help you explore the institute’s sample course and admission information. Choose a suggestion above or type a question below.<div class="message-disclaimer">Demo responses use predefined sample data, not real AI.</div></div></div></div>';
  $('#chat-error').hidden = true; $('#chat-input').value = ''; $('#char-count').textContent = '0 / 300'; showToast('Conversation cleared.');
}
function renderRecentQueries() {
  $('#recent-queries-body').innerHTML = seedQueries.slice(0, 4).map((query) => `<tr><td class="question-cell" title="${escapeHTML(query.question)}">${escapeHTML(query.question)}</td><td>${statusBadge(query.status)}</td><td><span class="category-tag">${escapeHTML(query.category)}</span></td></tr>`).join('');
}
function renderMetrics() {
  const total = seedQueries.length;
  const answered = seedQueries.filter((query) => query.status === 'answered').length;
  const unanswered = seedQueries.filter((query) => query.status === 'unanswered').length;
  $('#metric-documents').textContent = documents.length;
  $('#metric-total').textContent = total; $('#metric-answered').textContent = answered; $('#metric-unanswered').textContent = unanswered;
  $('#answered-percent').textContent = `${Math.round(answered / total * 100)}% of sample queries`;
  $('#sidebar-unanswered').textContent = unanswered;
  $('#query-total').textContent = total; $('#query-answered').textContent = answered; $('#query-unanswered').textContent = unanswered;
  $('#answered-bar').style.width = `${answered / total * 100}%`; $('#unanswered-bar').style.width = `${unanswered / total * 100}%`;
  $('#answered-bar-label').textContent = `${Math.round(answered / total * 100)}%`; $('#unanswered-bar-label').textContent = `${Math.round(unanswered / total * 100)}%`;
  $('#document-count').textContent = documents.length;
}
function renderDocuments(filter = '') {
  const needle = filter.trim().toLowerCase();
  const filtered = documents.filter((doc) => `${doc.name} ${doc.category} ${doc.type} ${doc.section}`.toLowerCase().includes(needle));
  $('#document-grid').innerHTML = filtered.map((doc) => {
    const iconClass = doc.type === 'PDF' ? 'pdf' : 'txt';
    return `<article class="document-card"><div class="document-card-top"><span class="file-icon ${iconClass}" aria-hidden="true">${doc.type === 'PDF' ? '▤' : '≡'}</span><div class="document-card-copy"><h3>${escapeHTML(doc.name)}</h3><p>${escapeHTML(doc.category)}</p></div></div><span class="document-status">${escapeHTML(doc.status)}</span><div class="document-card-bottom"><small>Sample content · ${escapeHTML(doc.type)}</small><button class="document-view-button" type="button" data-source-id="${escapeHTML(doc.id)}">View details →</button></div></article>`;
  }).join('');
  $('#document-result-count').textContent = `${filtered.length} ${filtered.length === 1 ? 'document' : 'documents'}`;
  $('#documents-empty').hidden = filtered.length !== 0; $('#document-grid').hidden = filtered.length === 0;
}
function renderQueryList() {
  const filtered = seedQueries.filter((query) => state.queryFilter === 'all' || query.status === state.queryFilter);
  $('#query-list').innerHTML = filtered.map((query) => `<button type="button" class="query-row ${state.selectedQueryId === query.id ? 'selected' : ''}" data-query-id="${escapeHTML(query.id)}" aria-pressed="${state.selectedQueryId === query.id}"><span class="query-row-main"><strong>${escapeHTML(query.question)}</strong><small>${escapeHTML(query.category)} · ${escapeHTML(query.age)}</small></span>${statusBadge(query.status)}<span class="query-row-arrow" aria-hidden="true">›</span></button>`).join('');
  $('#queries-empty').hidden = filtered.length > 0; $('#query-list').hidden = filtered.length === 0;
}
function selectQuery(id, rerender = true) {
  const query = seedQueries.find((item) => item.id === id);
  if (!query) { $('#query-detail').innerHTML = '<div class="detail-placeholder"><span class="detail-placeholder-icon">☷</span><h3>Question unavailable</h3><p>This demo query could not be found. Select another question.</p></div>'; return; }
  state.selectedQueryId = id;
  const answer = query.answerId ? findAnswer(query.answerId) : null;
  const doc = answer?.sourceId ? findDocument(answer.sourceId) : null;
  const detail = `<div class="query-detail-content"><div class="detail-topline"><p class="eyebrow">QUESTION DETAILS</p>${statusBadge(query.status)}</div><h3>${escapeHTML(query.question)}</h3><div class="detail-field"><label>CATEGORY</label><p>${escapeHTML(query.category)}</p></div><div class="detail-field"><label>DEMO RESPONSE</label><p>${escapeHTML(answer?.answer || 'No matching answer is included in the demo knowledge base. Institute staff would need to provide the correct information.')}</p></div>${doc ? `<div class="detail-field"><label>ASSOCIATED SOURCE</label><div class="detail-source"><span class="detail-source-icon" aria-hidden="true">▤</span><span><strong>${escapeHTML(doc.name)}</strong><small>${escapeHTML(answer.sourceSection || doc.section)}</small></span><button type="button" data-source-id="${escapeHTML(doc.id)}" data-source-section="${escapeHTML(answer.sourceSection || doc.section)}">View</button></div></div>` : '<div class="detail-fallback">No source is available for this question in the sample documents. Staff review would be required.</div>'}<div class="detail-field"><label>RECEIVED</label><p>${escapeHTML(query.age)} · Illustrative sample record</p></div></div>`;
  $('#query-detail').innerHTML = detail;
  if (rerender) renderQueryList();
}

// Main navigation works for both sidebar and inline action buttons.
document.addEventListener('click', (event) => {
  const nav = event.target.closest('[data-view]');
  if (nav) { navigate(nav.dataset.view); return; }
  const sourceButton = event.target.closest('[data-source-id]');
  if (sourceButton) { openSourceModal(sourceButton.dataset.sourceId, sourceButton.dataset.sourceSection); return; }
  const suggestion = event.target.closest('[data-question]');
  if (suggestion) { submitQuestion(suggestion.dataset.question); return; }
  const queryButton = event.target.closest('[data-query-id]');
  if (queryButton) { selectQuery(queryButton.dataset.queryId); }
});
$('#chat-form').addEventListener('submit', (event) => { event.preventDefault(); submitQuestion($('#chat-input').value); });
$('#chat-input').addEventListener('input', () => {
  const input = $('#chat-input'); $('#char-count').textContent = `${input.value.length} / 300`; $('#chat-error').hidden = true;
  input.style.height = 'auto'; input.style.height = `${Math.min(input.scrollHeight, 110)}px`;
});
$('#chat-input').addEventListener('keydown', (event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); $('#chat-form').requestSubmit(); } });
$('#clear-chat').addEventListener('click', clearChat);
$('#document-search').addEventListener('input', (event) => renderDocuments(event.target.value));
$('#clear-document-search').addEventListener('click', () => { $('#document-search').value = ''; renderDocuments(); $('#document-search').focus(); });
$('#query-filter').addEventListener('change', (event) => {
  state.queryFilter = event.target.value;
  const first = seedQueries.find((query) => state.queryFilter === 'all' || query.status === state.queryFilter);
  if (!first) { state.selectedQueryId = null; $('#query-detail').innerHTML = '<div class="detail-placeholder"><span class="detail-placeholder-icon">☷</span><h3>No questions in this category</h3><p>Choose another filter to see more sample questions.</p></div>'; }
  else selectQuery(first.id, false);
  renderQueryList();
});
$('#demo-file-input').addEventListener('change', (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  showToast(`Selected “${file.name}”. It has not been uploaded or processed.`);
  event.target.value = '';
});
$('#mobile-menu-button').addEventListener('click', () => {
  const menu = $('#mobile-nav'); const open = menu.hidden;
  menu.hidden = !open; $('#mobile-menu-button').setAttribute('aria-expanded', String(open)); $('#mobile-menu-button').setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
$('#modal-close').addEventListener('click', closeSourceModal);
$('#modal-done').addEventListener('click', closeSourceModal);
$('#source-modal').addEventListener('click', (event) => { if (event.target === $('#source-modal')) closeSourceModal(); });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (!$('#source-modal').hidden) { closeSourceModal(); return; }
    if (!$('#mobile-nav').hidden) { $('#mobile-nav').hidden = true; $('#mobile-menu-button').setAttribute('aria-expanded', 'false'); $('#mobile-menu-button').focus(); }
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && state.currentView === 'knowledge') { event.preventDefault(); $('#document-search').focus(); }
  if (!$('#source-modal').hidden && event.key === 'Tab') {
    const modal = $('.source-modal'); const focusable = $$('button:not([disabled]),a[href],input:not([disabled]),[tabindex]:not([tabindex="-1"])', modal).filter((el) => el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});

// Initialize all views and allow direct links such as index.html#knowledge.
renderMetrics(); renderRecentQueries(); renderDocuments(); renderQueryList();
const initialView = window.location.hash.replace('#', '');
navigate(['chat', 'dashboard', 'knowledge', 'queries'].includes(initialView) ? initialView : 'chat');
