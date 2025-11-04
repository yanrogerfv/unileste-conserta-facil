// Cliente page logic
(function () {
  function bindTabs() {
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');
    const loginTab = document.getElementById('client-login-tab');
    const registerTab = document.getElementById('client-register-tab');
    if (!tabLogin || !tabRegister || !loginTab || !registerTab) return;

    tabLogin.addEventListener('click', () => {
      tabLogin.classList.add('active');
      tabRegister.classList.remove('active');
      loginTab.classList.remove('hidden');
      registerTab.classList.add('hidden');
    });
    tabRegister.addEventListener('click', () => {
      tabRegister.classList.add('active');
      tabLogin.classList.remove('active');
      registerTab.classList.remove('hidden');
      loginTab.classList.add('hidden');
    });
  }

  function showDashboard(user) {
    const auth = document.getElementById('client-auth');
    const dash = document.getElementById('client-dashboard');
    if (auth) auth.style.display = 'none';
    if (dash) dash.classList.add('active');
    const nameEl = document.getElementById('client-name');
    if (nameEl) nameEl.textContent = user.name || '';
    loadClientDashboard(user);
  }

  function loadClientDashboard(user) {
    const tickets = getTickets().filter(t => t.clientEmail === user.email);
    const total = document.getElementById('client-total');
    const pending = document.getElementById('client-pending');
    const completed = document.getElementById('client-completed');
    if (total) total.textContent = tickets.length;
    if (pending) pending.textContent = tickets.filter(t => t.status !== 'CONCLUIDO').length;
    if (completed) completed.textContent = tickets.filter(t => t.status === 'CONCLUIDO').length;

    // Coupons section (create or update)
    const dashboardContent = document.querySelector('#client-dashboard .dashboard-content');
    if (dashboardContent) {
      let couponsContainer = document.getElementById('client-coupons-container');
      const coupons = (typeof getCoupons === 'function') ? getCoupons().filter(c => c.email === user.email && !c.used) : [];
      const couponsHTML = coupons.length > 0 ? `
        <div class="card" id="client-coupons-list">
          <h3>Cupons Disponíveis</h3>
          ${coupons.map(c => `
            <div style="display:flex; justify-content:space-between; align-items:center; padding:0.5rem 0; border-bottom:1px dashed var(--border);">
              <div>
                <div style="font-weight:700;">${c.code}</div>
                <div style="font-size:0.9rem; color:var(--gray);">${c.percent}% - Emitido em ${formatDate(c.issuedAt)}</div>
              </div>
              <div><button class="btn btn-outline" data-copy="${c.code}">Copiar</button></div>
            </div>
          `).join('')}
        </div>` : '';

      if (!couponsContainer) {
        couponsContainer = document.createElement('div');
        couponsContainer.id = 'client-coupons-container';
        // insert after stats grid
        const stats = document.querySelector('#client-dashboard .stats-grid');
        if (stats && stats.parentNode) stats.parentNode.insertBefore(couponsContainer, stats.nextSibling);
        else dashboardContent.insertBefore(couponsContainer, dashboardContent.firstChild);
      }
      couponsContainer.innerHTML = couponsHTML;

      // bind copy buttons
      couponsContainer.querySelectorAll('[data-copy]').forEach(btn => btn.addEventListener('click', (e) => {
        const code = e.currentTarget.getAttribute('data-copy');
        try {
          navigator.clipboard?.writeText(code);
          alert('Cupom copiado: ' + code);
        } catch {
          prompt('Copie o cupom:', code);
        }
      }));
    }

    const tbody = document.getElementById('client-tickets-list');
    if (!tbody) return;
    tbody.innerHTML = '';
    tickets.sort((a, b) => new Date(b.date) - new Date(a.date)).forEach(ticket => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${ticket.id}</strong></td>
        <td>${ticket.model}</td>
        <td><span class="status-badge status-${(ticket.status||'').toLowerCase()}">${ticket.status}</span></td>
        <td>${formatDate(ticket.date)}</td>
        <td class="actions">
          <button class="btn btn-sm btn-primary" data-view="${ticket.id}">Ver Detalhes</button>
        </td>`;
      tbody.appendChild(tr);
    });
    tbody.querySelectorAll('[data-view]').forEach(btn => btn.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-view');
      viewClientTicketDetails(id);
    }));
  }

  function viewClientTicketDetails(ticketId) {
    const tickets = getTickets();
    const ticket = tickets.find(t => t.id === ticketId);
    if (!ticket) return;

    const statusMap = { 'RECEBIDO': 'Recebido', 'AVALIADO': 'Avaliado', 'ANALISE': 'Em Análise', 'PROCESSO': 'Em Processo', 'CONCLUIDO': 'Concluído' };
    let html = `
      <div style="margin-bottom: 1.5rem;">
        <h3>Código: ${ticket.id}</h3>
        <p><strong>Modelo:</strong> ${ticket.model}</p>
  <p><strong>Prioridade:</strong> ${priorityBadge(ticket.priority, ticket.fixedDate)}</p>
        <p><strong>Status:</strong> <span class="status-badge status-${(ticket.status||'').toLowerCase()}">${statusMap[ticket.status] || ticket.status}</span></p>
        <p><strong>Data:</strong> ${formatDate(ticket.date)}</p>
        <p><strong>Descrição:</strong> ${ticket.description}</p>
      </div>`;

    if (ticket.budget && ticket.budget.approved === false) {
      html += `
        <div class="alert alert-info">
          <h4>Orçamento Pendente</h4>
          <p><strong>Descrição:</strong> ${ticket.budget.description}</p>
          <p><strong>Peças:</strong> ${ticket.budget.parts || 'N/A'}</p>
          <p><strong>Valor:</strong> R$ ${Number(ticket.budget.value).toFixed(2)}</p>
          <p><strong>Prazo:</strong> ${ticket.budget.deadline} dias</p>
          <div style="margin-top: 1rem; display: flex; gap: 1rem;">
            <button class="btn btn-success" id="approve-budget">Aprovar</button>
            <button class="btn btn-danger" id="reject-budget">Recusar</button>
          </div>
        </div>`;
    } else if (ticket.budget && ticket.budget.approved) {
      html += `
        <div class="alert alert-success">
          <h4>Orçamento Aprovado</h4>
          <p><strong>Valor:</strong> R$ ${Number(ticket.budget.value).toFixed(2)}</p>
          <p><strong>Prazo:</strong> ${ticket.budget.deadline} dias</p>
        </div>`;
    }

    if (ticket.status === 'CONCLUIDO' && !ticket.rating) {
      html += `
        <div style="margin-top: 1.5rem;">
          <h4>Avaliar Serviço</h4>
          <div style="display:flex; gap:0.5rem; margin:1rem 0;">
            ${[1,2,3,4,5].map(star => `<button data-rate="${star}" style="font-size:2rem; background:none; border:none; cursor:pointer;">⭐</button>`).join('')}
          </div>
        </div>`;
    } else if (ticket.rating) {
      html += `<div class="alert alert-success"><p><strong>Sua avaliação:</strong> ${'⭐'.repeat(ticket.rating)}</p></div>`;
    }

    html += `
      <div style="margin-top: 1.5rem;">
        <h4>Histórico de Atualizações</h4>
        <div style="max-height: 300px; overflow-y: auto;">
          ${(ticket.updates||[]).map(u => `
            <div style="padding: 0.75rem; border-left: 3px solid var(--primary); margin-bottom: 0.5rem; background: var(--light);">
              <p style="margin: 0; font-size: 0.85rem; color: var(--gray);">${u.date}</p>
              <p style="margin: 0; font-weight: 600;">${u.status}</p>
              <p style="margin: 0;">${u.note||''}</p>
            </div>`).join('')}
        </div>
      </div>`;

    const container = document.getElementById('ticket-details-content');
    if (container) container.innerHTML = html;
    openModal('ticket-details-modal');

    // bind approve/reject
    const approveBtn = document.getElementById('approve-budget');
    const rejectBtn = document.getElementById('reject-budget');
    if (approveBtn) approveBtn.addEventListener('click', () => approveBudget(ticketId, true));
    if (rejectBtn) rejectBtn.addEventListener('click', () => approveBudget(ticketId, false));

    // bind rating
    document.querySelectorAll('[data-rate]').forEach(btn => btn.addEventListener('click', (e) => {
      const rating = Number(e.currentTarget.getAttribute('data-rate'));
      rateService(ticketId, rating);
    }));
  }

  function approveBudget(ticketId, approved) {
    const tickets = getTickets();
    const t = tickets.find(tt => tt.id === ticketId);
    if (!t || !t.budget) return;
    t.budget.approved = approved;
    if (approved) {
      t.status = 'PROCESSO';
      t.updates = t.updates || [];
      t.updates.push({ date: new Date().toLocaleString('pt-BR'), status: 'PROCESSO', note: 'Orçamento aprovado pelo cliente' });
      alert('Orçamento aprovado! O técnico iniciará o reparo.');
    } else {
      t.status = 'AVALIADO';
      t.budget = null;
      t.updates = t.updates || [];
      t.updates.push({ date: new Date().toLocaleString('pt-BR'), status: 'AVALIADO', note: 'Orçamento recusado pelo cliente' });
      alert('Orçamento recusado. O técnico foi notificado.');
    }
    setTickets(tickets);
    closeModal('ticket-details-modal');
    const user = getCurrentUser();
    if (user) loadClientDashboard(user);
  }

  function rateService(ticketId, rating) {
    const tickets = getTickets();
    const t = tickets.find(tt => tt.id === ticketId);
    if (!t) return;
    t.rating = rating;
    setTickets(tickets);
    alert(`Obrigado pela sua avaliação de ${rating} estrelas!`);
    closeModal('ticket-details-modal');
    const user = getCurrentUser();
    if (user) loadClientDashboard(user);
  }

  function bindAuth() {
    const loginForm = document.getElementById('client-login-form');
    if (loginForm) loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('client-login-email').value.trim();
      const password = document.getElementById('client-login-password').value;
      const user = getUsers().find(u => u.email === email && u.password === password && u.role === 'cliente');
      if (!user) { alert('Email ou senha incorretos!'); return; }
      setCurrentUser(user);
      showDashboard(user);
    });

    const registerForm = document.getElementById('client-register-form');
    if (registerForm) registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('client-register-name').value.trim();
      const email = document.getElementById('client-register-email').value.trim();
      const phone = document.getElementById('client-register-phone').value.trim();
      const birthdate = document.getElementById('client-register-birthdate').value;
      const password = document.getElementById('client-register-password').value;
      const confirm = document.getElementById('client-register-password-confirm').value;
      if (password !== confirm) { alert('As senhas não coincidem!'); return; }
      const users = getUsers();
      if (users.find(u => u.email === email)) { alert('Este email já está cadastrado!'); return; }
      const newUser = { id: 'u' + Date.now(), email, password, name, phone, birthdate, role: 'cliente' };
      users.push(newUser); setUsers(users);
      alert('Cadastro realizado com sucesso! Faça login para continuar.');
      document.getElementById('tab-login').click();
      registerForm.reset();
    });
  }

  function bindLogout() {
    const btn = document.getElementById('client-logout');
    if (btn) btn.addEventListener('click', () => {
      clearCurrentUser();
      window.location.href = '../index.html';
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    try { initializeData(); } catch {}
    bindTabs();
    bindAuth();
    bindLogout();

    // If already logged, go straight to dashboard
    const cu = getCurrentUser();
    if (cu && cu.role === 'cliente') {
      showDashboard(cu);
    }
  });
})();
