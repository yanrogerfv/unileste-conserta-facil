// Landing page behaviors (schedule + tracking)
(function () {
  document.addEventListener('DOMContentLoaded', () => {
    try { initializeData(); } catch {}

    // Schedule form
    const scheduleForm = document.getElementById('schedule-form');
    if (scheduleForm) {
      scheduleForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('schedule-name').value.trim();
        const email = document.getElementById('schedule-email').value.trim();
        const model = document.getElementById('schedule-model').value.trim();
        const contact = document.getElementById('schedule-contact').value;
        const contactInfo = document.getElementById('schedule-contact-info').value.trim();
        const description = document.getElementById('schedule-description').value.trim();

        if (!name || !email || !model || !contact || !contactInfo || !description) {
          alert('Preencha todos os campos obrigatórios.');
          return;
        }

        const id = generateTicketId();
        const tickets = getTickets();
        tickets.push({
          id,
          clientName: name,
          clientEmail: email,
          model,
          contact,
          contactInfo,
          description,
          priority: 'Standard',
          status: 'RECEBIDO',
          technicianId: null,
          date: new Date().toISOString().slice(0, 10),
          updates: [{ date: new Date().toLocaleString('pt-BR'), status: 'RECEBIDO', note: 'Chamado criado' }]
        });
        setTickets(tickets);

        const codeEl = document.getElementById('ticket-code');
        if (codeEl) codeEl.textContent = id;
        closeModal('schedule-modal');
        openModal('confirmation-modal');
        scheduleForm.reset();
      });
    }

    // Track behavior
    const trackBtn = document.querySelector('#track-modal .btn.btn-primary');
    if (trackBtn) {
      trackBtn.addEventListener('click', () => trackTicket());
    }

    // Prefill schedule if logged client
    const openBtn = document.querySelector('[onclick="openScheduleModal()"]');
    if (openBtn) {
      // no op; button already calls window.openScheduleModal
    }

    // Mobile nav toggle
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (navToggle && navLinks) {
      navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
      });
      // close menu when a link is clicked (navigation) for better UX
      navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('active')));
    }
  });

  window.openScheduleModal = function () {
    const current = (typeof getCurrentUser === 'function') ? getCurrentUser() : null;
    if (current && current.role === 'cliente') {
      const n = document.getElementById('schedule-name');
      const e = document.getElementById('schedule-email');
      const c = document.getElementById('schedule-contact');
      const ci = document.getElementById('schedule-contact-info');
      if (n) n.value = current.name || '';
      if (e) e.value = current.email || '';
      if (c) c.value = 'whatsapp';
      if (ci) ci.value = current.phone || '';
    } else {
      const f = document.getElementById('schedule-form');
      if (f) f.reset();
    }
    openModal('schedule-modal');
  };

  window.openTrackModal = function () {
    closeModal('confirmation-modal');
    openModal('track-modal');
  };

  window.trackTicket = function () {
    const code = (document.getElementById('track-code') || {}).value || '';
    const result = document.getElementById('track-result');
    if (!result) return;
    result.innerHTML = '';

    const ticket = getTickets().find(t => (t.id || '').toLowerCase() === code.trim().toLowerCase());
    if (!ticket) {
      result.innerHTML = '<div class="alert alert-info">Nenhum chamado encontrado com esse código.</div>';
      return;
    }

    const statusMap = { 'RECEBIDO': 'Recebido', 'AVALIADO': 'Avaliado', 'ANALISE': 'Em Análise', 'PROCESSO': 'Em Processo', 'CONCLUIDO': 'Concluído' };
    const updates = (ticket.updates || []).map(u => `
      <div style="padding: 0.75rem; border-left: 3px solid var(--primary); margin-bottom: 0.5rem; background: var(--light);">
        <p style="margin:0; font-size:0.85rem; color: var(--gray);">${u.date}</p>
        <p style="margin:0; font-weight:600;">${statusMap[u.status] || u.status}</p>
        <p style="margin:0;">${u.note || ''}</p>
      </div>
    `).join('');

    result.innerHTML = `
      <div class="card">
        <h3>Chamado ${ticket.id}</h3>
        <p><strong>Cliente:</strong> ${ticket.clientName}</p>
        <p><strong>Modelo:</strong> ${ticket.model}</p>
        <p><strong>Status atual:</strong> <span class="status-badge status-${(ticket.status||'').toLowerCase()}">${statusMap[ticket.status] || ticket.status}</span></p>
        <p><strong>Data:</strong> ${formatDate(ticket.date)}</p>
        <div style="margin-top:1rem;">
          <h4>Histórico</h4>
          <div style="max-height:300px; overflow-y:auto;">${updates}</div>
        </div>
      </div>
    `;
  };
})();
