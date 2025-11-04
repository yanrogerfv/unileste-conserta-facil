// Staff (tecnico + gestor) logic
(function () {
  function showOnly(id) {
    const auth = document.getElementById('staff-auth');
    const tech = document.getElementById('tech-dashboard');
    const manager = document.getElementById('manager-dashboard');
    if (auth) auth.style.display = (id === 'auth') ? 'block' : 'none';
    if (tech) tech.classList.toggle('active', id === 'tech');
    if (manager) manager.classList.toggle('active', id === 'manager');
  }

  function viewTicketDetails(ticketId) {
    const tickets = getTickets();
    const users = getUsers();
    const t = tickets.find(tt => tt.id === ticketId);
    if (!t) return;
    const tech = users.find(u => u.id === t.technicianId);
    const html = `
      <div style="margin-bottom: 1.5rem;">
        <h3>Código: ${t.id}</h3>
        <p><strong>Cliente:</strong> ${t.clientName}</p>
        <p><strong>Modelo:</strong> ${t.model}</p>
        <p><strong>Status:</strong> <span class="status-badge status-${(t.status||'').toLowerCase()}">${t.status}</span></p>
        <p id="ticket-priority-display"><strong>Prioridade:</strong> ${priorityBadge(t.priority, t.fixedDate)}</p>
        <p><strong>Técnico:</strong> ${tech ? tech.name : 'Não atribuído'}</p>
        <p><strong>Data:</strong> ${formatDate(t.date)}</p>
        ${t.budget ? `<div class="alert alert-info"><p><strong>Orçamento:</strong> R$ ${Number(t.budget.value).toFixed(2)} ${t.budget.approved === true ? '(Aprovado)' : t.budget.approved === false ? '(Recusado)' : '(Pendente)'}</p></div>` : ''}
      </div>
      <div style="display:flex; gap:0.5rem; margin-bottom:1rem;">
        ${!t.budget ? `<button class="btn btn-success" id="btn-orcar">Criar Orçamento</button>` : ''}
        ${t.status !== 'CONCLUIDO' ? `<button class="btn btn-primary" id="btn-complete">Marcar como Concluído</button>` : ''}
      </div>
      <div>
        <h4>Histórico</h4>
        <div style="max-height: 300px; overflow-y: auto;">
          ${(t.updates||[]).map(u => `<div style=\"padding:0.75rem; border-left:3px solid var(--primary); margin-bottom:0.5rem; background:var(--light);\">`
            + `<p style=\"margin:0; font-size:0.85rem; color: var(--gray);\">${u.date}</p>`
            + `<p style=\"margin:0; font-weight:600;\">${u.status}</p>`
            + `<p style=\"margin:0;\">${u.note||''}</p>`
            + `</div>`).join('')}
        </div>
      </div>`;
    const container = document.getElementById('ticket-details-content');
    if (container) container.innerHTML = html;
    openModal('ticket-details-modal');
    const orcar = document.getElementById('btn-orcar');
    if (orcar) orcar.addEventListener('click', () => openBudgetModal(ticketId));
    const completeBtn = document.getElementById('btn-complete');
    if (completeBtn) completeBtn.addEventListener('click', () => {
      if (!confirm('Confirma marcar este chamado como CONCLUÍDO?')) return;
      finalizeTicket(ticketId);
    });

    // Priority editor (only for technicians)
    const currentUser = getCurrentUser();
    if (currentUser && currentUser.role === 'tecnico') {
      // render a select to change priority
      const priorityHtml = `
        <div style="margin-top:0.5rem; display:flex; gap:0.5rem; align-items:center;">
          <label for="priority-select" style="font-weight:600;">Prioridade:</label>
          <select id="priority-select" style="padding:0.5rem; border-radius:6px; border:1px solid var(--border);">
            <option value="Standard">Standard</option>
            <option value="Fixed Date">Fixed Date</option>
            <option value="Expedite">Expedite</option>
          </select>
          <input type="date" id="priority-date" style="padding:0.4rem; border-radius:6px; border:1px solid var(--border); display:none;" />
          <button class="btn btn-primary" id="save-priority">Salvar</button>
        </div>`;

      const container = document.getElementById('ticket-details-content');
      if (container) container.insertAdjacentHTML('beforeend', priorityHtml);
      const sel = document.getElementById('priority-select');
      if (sel) sel.value = t.priority || 'Standard';
      const dateInput = document.getElementById('priority-date');
      if (dateInput) {
        if (t.priority === 'Fixed Date' && t.fixedDate) dateInput.value = t.fixedDate;
        dateInput.style.display = (sel.value === 'Fixed Date') ? 'inline-block' : 'none';
      }
      // toggle date input when select changes
      if (sel && dateInput) sel.addEventListener('change', (e) => {
        dateInput.style.display = (e.target.value === 'Fixed Date') ? 'inline-block' : 'none';
      });
      const saveBtn = document.getElementById('save-priority');
      if (saveBtn) saveBtn.addEventListener('click', () => {
        const newPriority = (document.getElementById('priority-select') || {}).value || 'Standard';
        const dateVal = (document.getElementById('priority-date') || {}).value || null;
        // validation: if Fixed Date must provide a date
        if (newPriority === 'Fixed Date' && !dateVal) {
          alert('Selecione a data ao escolher Fixed Date.');
          return;
        }
        const tickets = getTickets();
        const ticket = tickets.find(tt => tt.id === ticketId);
        if (!ticket) return;
        ticket.priority = newPriority;
        if (newPriority === 'Fixed Date') {
          ticket.fixedDate = dateVal;
        } else {
          delete ticket.fixedDate;
        }
        ticket.updates = ticket.updates || [];
        const note = `Prioridade alterada para ${newPriority}` + (newPriority === 'Fixed Date' && dateVal ? ` (data: ${dateVal})` : '') + ` por ${currentUser.name}`;
        ticket.updates.push({ date: new Date().toLocaleString('pt-BR'), status: ticket.status, note });
        setTickets(tickets);
        // update display using helper
        const disp = document.getElementById('ticket-priority-display');
        if (disp) disp.innerHTML = `<strong>Prioridade:</strong> ${priorityBadge(ticket.priority, ticket.fixedDate)}`;
        alert('Prioridade atualizada: ' + newPriority);
      });
    }
  }

  function finalizeTicket(ticketId) {
    const tickets = getTickets();
    const t = tickets.find(tt => tt.id === ticketId);
    if (!t) return;
    t.status = 'CONCLUIDO';
    const today = new Date().toISOString().slice(0,10);
    t.completedDate = today;
    t.updates = t.updates || [];
    t.updates.push({ date: new Date().toLocaleString('pt-BR'), status: 'CONCLUIDO', note: 'Serviço concluído' });
    setTickets(tickets);

    // Award coupon if this is the client's 3rd completed service
    try {
      const coupon = awardCouponIfThirdCompleted(t.clientEmail, t.id);
      if (coupon) {
        alert(`Cupom concedido ao cliente (${t.clientName}): ${coupon.code} — ${coupon.percent}% de desconto`);
      }
    } catch (err) {
      console.warn('Erro ao tentar gerar cupom:', err);
    }

    // Refresh dashboards/views
    const cu = getCurrentUser();
    if (cu?.role === 'tecnico') loadTechDashboard();
    if (cu?.role === 'gestor') loadManagerDashboard();
    // close details and reopen to show updated status
    closeModal('ticket-details-modal');
  }

  function openBudgetModal(ticketId) {
    const input = document.getElementById('budget-ticket-id');
    if (input) input.value = ticketId;
    const form = document.getElementById('budget-form');
    if (form) form.reset();
    closeModal('ticket-details-modal');
    openModal('budget-modal');
  }

  function bindBudgetForm() {
    const form = document.getElementById('budget-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const ticketId = document.getElementById('budget-ticket-id').value;
      const description = document.getElementById('budget-description').value.trim();
      const value = parseFloat(document.getElementById('budget-amount').value);
      const deadline = parseInt(document.getElementById('budget-deadline').value, 10);
      const tickets = getTickets();
      const t = tickets.find(tt => tt.id === ticketId);
      if (!t) return;
      t.budget = { description, value, deadline, approved: false };
      t.status = 'ANALISE';
      t.updates = t.updates || [];
      t.updates.push({ date: new Date().toLocaleString('pt-BR'), status: 'ANALISE', note: 'Orçamento enviado ao cliente' });
      setTickets(tickets);
      alert('Orçamento criado e enviado ao cliente.');
      closeModal('budget-modal');
      // refresh dashboards
      const cu = getCurrentUser();
      if (cu?.role === 'tecnico') loadTechDashboard();
      if (cu?.role === 'gestor') loadManagerDashboard();
    });
  }

  function loadTechDashboard() {
    const tickets = getTickets();
    const cu = getCurrentUser();
    if (!cu) return;

    const pending = tickets.filter(t => t.status === 'RECEBIDO' || !t.technicianId).length;
    const inProgress = tickets.filter(t => t.technicianId === cu.id && ['AVALIADO','ANALISE','PROCESSO'].includes(t.status)).length;
    const today = new Date().toISOString().slice(0,10);
    const completedToday = tickets.filter(t => t.technicianId === cu.id && t.status === 'CONCLUIDO' && t.completedDate === today).length;

    const nameEl = document.getElementById('tech-name');
    if (nameEl) nameEl.textContent = cu.name || '';
    const p1 = document.getElementById('tech-pending'); if (p1) p1.textContent = pending;
    const p2 = document.getElementById('tech-progress'); if (p2) p2.textContent = inProgress;
    const p3 = document.getElementById('tech-completed'); if (p3) p3.textContent = completedToday;

    renderTechTickets();
  }

  function renderTechTickets(searchTerm = '') {
    const tickets = getTickets();
    let filtered = tickets;
    if (searchTerm) {
      filtered = tickets.filter(t => (t.id||'').toLowerCase().includes(searchTerm.toLowerCase()) || (t.clientName||'').toLowerCase().includes(searchTerm.toLowerCase()));
    }
    const tbody = document.getElementById('tech-tickets-list');
    if (!tbody) return;
    tbody.innerHTML = '';
    filtered.sort((a,b) => new Date(b.date) - new Date(a.date)).forEach(t => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${t.id}</strong></td>
        <td>${priorityBadge(t.priority, t.fixedDate)}</td>
        <td>${t.clientName}</td>
        <td>${t.model}</td>
        <td><span class="status-badge status-${(t.status||'').toLowerCase()}">${t.status}</span></td>
        <td>${formatDate(t.date)}</td>
        <td class="actions">
          <button class="btn btn-sm btn-primary" data-view="${t.id}">Ver</button>
          ${!t.budget ? `<button class="btn btn-sm btn-success" data-orcar="${t.id}">Orçar</button>` : ''}
        </td>`;
      tbody.appendChild(tr);
    });
    tbody.querySelectorAll('[data-view]').forEach(btn => btn.addEventListener('click', (e) => viewTicketDetails(e.currentTarget.getAttribute('data-view'))));
    tbody.querySelectorAll('[data-orcar]').forEach(btn => btn.addEventListener('click', (e) => openBudgetModal(e.currentTarget.getAttribute('data-orcar'))));
  }

  function loadManagerDashboard() {
    const tickets = getTickets();
    const cu = getCurrentUser();
    const nameEl = document.getElementById('manager-name'); if (nameEl && cu) nameEl.textContent = cu.name || '';

    const total = document.getElementById('manager-total'); if (total) total.textContent = tickets.length;
    const pending = document.getElementById('manager-pending'); if (pending) pending.textContent = tickets.filter(t => t.status !== 'CONCLUIDO').length;

    const completed = tickets.filter(t => t.status === 'CONCLUIDO' && t.completedDate);
    let avgDays = 0;
    if (completed.length > 0) {
      const totalDays = completed.reduce((sum, t) => {
        const start = new Date(t.date); const end = new Date(t.completedDate);
        return sum + ((end - start) / (1000*60*60*24));
      }, 0);
      avgDays = (totalDays / completed.length).toFixed(1);
    }
    const avgEl = document.getElementById('manager-avgtime'); if (avgEl) avgEl.textContent = avgDays;

    const rated = tickets.filter(t => t.rating);
    let avgRating = 0;
    if (rated.length > 0) {
      const totalRating = rated.reduce((sum, t) => sum + t.rating, 0);
      avgRating = ((totalRating / rated.length / 5) * 100).toFixed(0);
    }
    const sat = document.getElementById('manager-satisfaction'); if (sat) sat.textContent = avgRating + '%';

    renderManagerTickets();
    renderManagerHistory();
    renderManagerMetrics();
  }

  function renderManagerTickets(searchTerm = '') {
    const tickets = getTickets();
    const users = getUsers();
    let filtered = tickets.filter(t => t.status !== 'CONCLUIDO');
    if (searchTerm) filtered = filtered.filter(t => (t.id||'').toLowerCase().includes(searchTerm.toLowerCase()) || (t.clientName||'').toLowerCase().includes(searchTerm.toLowerCase()));

    const tbody = document.getElementById('manager-tickets-list');
    if (!tbody) return;
    tbody.innerHTML = '';
    filtered.sort((a,b) => new Date(a.date) - new Date(b.date)).forEach(t => {
      const tech = users.find(u => u.id === t.technicianId);
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${t.id}</strong></td>
        <td>${priorityBadge(t.priority, t.fixedDate)}</td>
        <td>${t.clientName}</td>
        <td>${t.model}</td>
        <td><span class="status-badge status-${(t.status||'').toLowerCase()}">${t.status}</span></td>
        <td>${tech ? tech.name : 'Não atribuído'}</td>
        <td>${formatDate(t.date)}</td>
        <td class="actions"><button class="btn btn-sm btn-primary" data-view="${t.id}">Ver</button></td>`;
      tbody.appendChild(tr);
    });
    tbody.querySelectorAll('[data-view]').forEach(btn => btn.addEventListener('click', (e) => viewTicketDetails(e.currentTarget.getAttribute('data-view'))));
  }

  function renderManagerHistory() {
    const tickets = getTickets();
    const users = getUsers();
    const completed = tickets.filter(t => t.status === 'CONCLUIDO');
    const tbody = document.getElementById('manager-history-list');
    if (!tbody) return;
    tbody.innerHTML = '';
    completed.sort((a,b) => new Date(b.completedDate) - new Date(a.completedDate)).forEach(t => {
      const tech = users.find(u => u.id === t.technicianId);
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${t.id}</strong></td>
        <td>${priorityBadge(t.priority, t.fixedDate)}</td>
        <td>${t.clientName}</td>
        <td>${t.model}</td>
        <td>${tech ? tech.name : 'N/A'}</td>
        <td>${t.budget ? 'R$ ' + Number(t.budget.value).toFixed(2) : 'N/A'}</td>
        <td>${t.rating ? '⭐'.repeat(t.rating) : 'Não avaliado'}</td>
        <td>${formatDate(t.completedDate)}</td>`;
      tbody.appendChild(tr);
    });
  }

  function renderManagerMetrics() {
    const tickets = getTickets();
    const users = getUsers();
    const statusCounts = { 'RECEBIDO':0, 'AVALIADO':0, 'ANALISE':0, 'PROCESSO':0, 'CONCLUIDO':0 };
    tickets.forEach(t => { if (statusCounts[t.status] !== undefined) statusCounts[t.status]++; });
    const statusDiv = document.getElementById('metrics-status');
    if (statusDiv) {
      statusDiv.innerHTML = Object.keys(statusCounts).map(s => `
        <div style="display:flex; justify-content:space-between; padding:0.5rem; border-bottom:1px solid var(--border);">
          <span>${s}</span><strong>${statusCounts[s]}</strong>
        </div>`).join('');
    }

    const techs = users.filter(u => u.role === 'tecnico');
    const techDiv = document.getElementById('metrics-techs');
    if (techDiv) {
      techDiv.innerHTML = techs.map(tech => {
        const techTickets = tickets.filter(t => t.technicianId === tech.id);
        const completed = techTickets.filter(t => t.status === 'CONCLUIDO');
        return `
          <div style="margin-bottom:1rem; padding:0.5rem; border:1px solid var(--border); border-radius:5px;">
            <h4>${tech.name}</h4>
            <p>Total de Chamados: <strong>${techTickets.length}</strong></p>
            <p>Concluídos: <strong>${completed.length}</strong></p>
          </div>`;
      }).join('');
    }
  }

  function bindSearch() {
    const techSearch = document.getElementById('tech-search');
    if (techSearch) techSearch.addEventListener('input', (e) => renderTechTickets(e.target.value));
    const managerSearch = document.getElementById('manager-search');
    if (managerSearch) managerSearch.addEventListener('input', (e) => renderManagerTickets(e.target.value));
  }

  function bindManagerTabs() {
    const tabTickets = document.getElementById('tab-tickets');
    const tabHistory = document.getElementById('tab-history');
    const tabMetrics = document.getElementById('tab-metrics');
    const contTickets = document.getElementById('manager-tickets-tab');
    const contHistory = document.getElementById('manager-history-tab');
    const contMetrics = document.getElementById('manager-metrics-tab');
    function activate(which) {
      [tabTickets, tabHistory, tabMetrics].forEach(t => t && t.classList.remove('active'));
      [contTickets, contHistory, contMetrics].forEach(c => c && c.classList.add('hidden'));
      if (which === 'tickets') { tabTickets?.classList.add('active'); contTickets?.classList.remove('hidden'); }
      if (which === 'history') { tabHistory?.classList.add('active'); contHistory?.classList.remove('hidden'); }
      if (which === 'metrics') { tabMetrics?.classList.add('active'); contMetrics?.classList.remove('hidden'); }
    }
    if (tabTickets) tabTickets.addEventListener('click', () => activate('tickets'));
    if (tabHistory) tabHistory.addEventListener('click', () => activate('history'));
    if (tabMetrics) tabMetrics.addEventListener('click', () => activate('metrics'));
  }

  function bindLogin() {
    const form = document.getElementById('login-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim();
      const password = document.getElementById('login-password').value;
      const user = getUsers().find(u => u.email === email && u.password === password && (u.role === 'tecnico' || u.role === 'gestor'));
      if (!user) { alert('Email ou senha incorretos!'); return; }
      setCurrentUser(user);
      if (user.role === 'tecnico') {
        showOnly('tech');
        loadTechDashboard();
      } else {
        showOnly('manager');
        loadManagerDashboard();
      }
    });
  }

  function bindLogout() {
    const logout1 = document.getElementById('logout-btn');
    const logout2 = document.getElementById('logout-btn-2');
    function doLogout() { clearCurrentUser(); window.location.href = '../index.html'; }
    if (logout1) logout1.addEventListener('click', doLogout);
    if (logout2) logout2.addEventListener('click', doLogout);
  }

  document.addEventListener('DOMContentLoaded', () => {
    try { initializeData(); } catch {}
    bindBudgetForm();
    bindSearch();
    bindManagerTabs();
    bindLogin();
    bindLogout();

    // auto show if logged in
    const cu = getCurrentUser();
    if (cu?.role === 'tecnico') { showOnly('tech'); loadTechDashboard(); }
    else if (cu?.role === 'gestor') { showOnly('manager'); loadManagerDashboard(); }
    else { showOnly('auth'); }
  });
})();
