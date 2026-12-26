/**
 * Booking Overview & Analytics UI Sub-module
 * Extracted from booking.ui.js for modular maintainability.
 */
if (typeof BookingUI !== 'undefined') {
  Object.assign(BookingUI, {
  // 0. OVERVIEW DASHBOARD VIEW CONTROLLER
  renderOverview() {
    const user = BookingData.currentUser;
    if (!user) return;
    const isTechnician = user.role === 'technician' || Boolean(user.is_technician);
    const techId = user.tech_id || null;

    const now = new Date();
    const hour = now.getHours();
    let timeGreeting = 'Chào buổi sáng';
    if (hour >= 12 && hour < 18) {
      timeGreeting = 'Chào buổi chiều';
    } else if (hour >= 18 || hour < 5) {
      timeGreeting = 'Chào buổi tối';
    }

    // 1. Personalized Greeting & Role-Aware Subtitle
    const greetingNameEl = document.getElementById('overview-user-name');
    if (greetingNameEl) {
      const cleanName = BookingData.cleanUserName(user.full_name) || 'Bạn';
      greetingNameEl.textContent = cleanName;
    }

    // 2. Today's Date Badge
    const todayBadge = document.getElementById('overview-today-badge');
    const dayNames = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    const todayStr = BookingData.formatDateStr(now);
    const dateFormatted = `${dayNames[now.getDay()]}, ${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
    if (todayBadge) {
      todayBadge.textContent = dateFormatted;
    }

    // 3. Stats Calculation (Role-aware)
    const activeTechRecords = (BookingData.technicians || []).filter(t => t.is_active !== false);
    const activeTechIdSet = new Set(activeTechRecords.map(t => t.tech_id));
    const totalTechs = activeTechRecords.length;
    const totalUsers = (BookingData.users || []).length;
    const busyTodayTechIds = new Set(
      (BookingData.bookings || [])
        .filter(b => activeTechIdSet.has(b.tech_id) && b.booking_date <= todayStr && (b.end_date || b.booking_date) >= todayStr && (b.status === 'APPROVED' || b.status === 'PENDING'))
        .map(b => b.tech_id)
    );
    const availableTechs = Math.max(totalTechs - busyTodayTechIds.size, 0);
    const pendingCount = (BookingData.bookings || []).filter(b => b.status === 'PENDING').length;

    const greetingSubEl = document.getElementById('overview-user-subtitle');
    if (greetingSubEl) {
      if (isTechnician) {
        greetingSubEl.textContent = `${timeGreeting}! Theo dõi lịch làm việc cá nhân và các task hôm nay.`;
      } else if (user.role === 'admin') {
        greetingSubEl.textContent = `${timeGreeting}! Tổng quan nhân sự kỹ thuật, lịch làm việc và tiến độ task.`;
      } else if (user.role === 'approver') {
        greetingSubEl.textContent = `${timeGreeting}! Có ${pendingCount} yêu cầu chờ phê duyệt và ${availableTechs} kỹ sư sẵn sàng nhận task.`;
      } else {
        greetingSubEl.textContent = `${timeGreeting}! Tạo yêu cầu hỗ trợ kỹ thuật và theo dõi tiến độ phê duyệt.`;
      }
    }

    // 30-Day Rolling Window for Active Tasks
    const nowTime = Date.now();
    const thirtyDaysAgoTime = nowTime - (30 * 24 * 60 * 60 * 1000);
    const thirtyDaysFutureTime = nowTime + (30 * 24 * 60 * 60 * 1000);
    const shifts30Days = (BookingData.bookings || []).filter(b => {
      if (b.status !== 'APPROVED' && b.status !== 'COMPLETED') return false;
      if (isTechnician && techId && b.tech_id !== techId) return false;
      const dStr = b.booking_date || b.date;
      if (!dStr) return false;
      const bTime = new Date(dStr).getTime();
      if (isNaN(bTime)) return true;
      return bTime >= thirtyDaysAgoTime && bTime <= thirtyDaysFutureTime;
    });
    const approvedCount = shifts30Days.length;
    const userEmailLower = (user?.email || '').toLowerCase().trim();
    const myBookings = isTechnician
      ? (BookingData.bookings || []).filter(b => Boolean(techId) && b.tech_id === techId)
      : (BookingData.bookings || []).filter(b =>
          ((b.requester_email || '').toLowerCase().trim() === userEmailLower) ||
          ((b.created_by || '').toLowerCase().trim() === userEmailLower)
        );
    const myPendingCount = myBookings.filter(b => b.status === 'PENDING').length;
    const myActiveShiftsCount = myBookings.filter(b => b.status !== 'CANCELLED' && b.status !== 'REJECTED').length;

    const canViewApproval = BookingData.hasPermission('view_approval_queue');
    const canViewUsers = BookingData.hasPermission('view_users');

    const elAvail = document.getElementById('overview-stat-available');
    const cardAvail = document.getElementById('overview-card-available');
    const elPending = document.getElementById('overview-stat-pending');
    const elPendingLabel = document.getElementById('overview-stat-pending-label');
    const elPendingSub = document.getElementById('overview-stat-pending-sub');
    const cardPending = document.getElementById('overview-card-pending');

    const elApproved = document.getElementById('overview-stat-approved');
    const elUsers = document.getElementById('overview-stat-users');
    const elUsersLabel = document.getElementById('overview-stat-users-label');
    const elUsersSub = document.getElementById('overview-stat-users-sub');
    const cardUsers = document.getElementById('overview-card-users');

    const elAvailSub = document.getElementById('overview-stat-available-sub');
    const availBar = document.getElementById('overview-available-progress-bar');
    const pendingPill = document.getElementById('overview-pending-smart-pill');
    const elApprovedSub = document.getElementById('overview-stat-approved-sub');
    const sparklineEl = document.getElementById('overview-task-sparkline');
    const avatarStackEl = document.getElementById('overview-users-avatar-stack');

    const activeSampleShift = (BookingData.bookings || []).find(b =>
      b.booking_date <= todayStr &&
      (b.end_date || b.booking_date) >= todayStr &&
      (b.status === 'APPROVED' || b.status === 'PENDING')
    );

    if (isTechnician) {
      const hasShiftToday = Boolean(techId) && busyTodayTechIds.has(techId);
      if (elAvail) elAvail.textContent = hasShiftToday ? 'Đang làm task' : 'Sẵn sàng';
      if (availBar) {
        availBar.style.width = '100%';
        availBar.className = `h-full rounded-full transition-colors duration-300 ${hasShiftToday ? 'bg-amber-400' : 'bg-emerald-500'}`;
      }
      if (elAvailSub) elAvailSub.textContent = hasShiftToday ? 'Đang thực hiện task hôm nay' : 'Sẵn sàng nhận task';
      if (cardAvail) cardAvail.setAttribute('onclick', "BookingUI.switchTab('timeline')");
    } else {
      if (elAvail) elAvail.textContent = `${availableTechs}/${totalTechs}`;
      const availPct = totalTechs > 0 ? Math.round((availableTechs / totalTechs) * 100) : 0;
      if (availBar) {
        availBar.style.width = `${availPct > 0 ? Math.max(availPct, 12) : 100}%`;
        availBar.className = `h-full rounded-full transition-colors duration-300 ${totalTechs === 0 ? 'bg-slate-200' : (availableTechs > 0 ? 'bg-emerald-500' : 'bg-amber-400')}`;
      }
      if (elAvailSub) {
        if (totalTechs === 0) {
          elAvailSub.textContent = 'Chưa có kỹ sư';
        } else {
          elAvailSub.textContent = availableTechs === totalTechs
            ? 'Tất cả sẵn sàng nhận task'
            : (activeSampleShift ? `Đang làm task · ${activeSampleShift.location || activeSampleShift.title}` : `${busyTodayTechIds.size} đang thực hiện task`);
        }
      }
      if (cardAvail) cardAvail.setAttribute('onclick', "BookingUI.switchTab('technicians')");
    }

    const displayPendingVal = canViewApproval ? pendingCount : myPendingCount;
    if (canViewApproval) {
      if (elPending) elPending.textContent = pendingCount;
      if (elPendingLabel) elPendingLabel.textContent = 'Chờ phê duyệt';
      if (cardPending) cardPending.setAttribute('onclick', "BookingUI.switchTab('approval')");
    } else if (isTechnician) {
      if (elPending) elPending.textContent = myPendingCount;
      if (elPendingLabel) elPendingLabel.textContent = 'Task chờ duyệt';
      if (cardPending) cardPending.setAttribute('onclick', "BookingUI.switchTab('my-bookings')");
    } else {
      if (elPending) elPending.textContent = myPendingCount;
      if (elPendingLabel) elPendingLabel.textContent = 'Đơn chờ duyệt';
      if (cardPending) cardPending.setAttribute('onclick', "BookingUI.switchTab('my-bookings')");
    }

    if (pendingPill) {
      if (displayPendingVal > 0) {
        pendingPill.textContent = 'Cần xử lý';
        pendingPill.className = 'inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10.5px] font-medium bg-amber-50 text-amber-800 whitespace-nowrap';
      } else {
        pendingPill.textContent = 'Sạch hàng đợi';
        pendingPill.className = 'inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10.5px] font-medium bg-emerald-50 text-emerald-700 whitespace-nowrap';
      }
    }
    if (elPendingSub) {
      elPendingSub.textContent = displayPendingVal > 0
        ? `${displayPendingVal} yêu cầu đang đợi xử lý`
        : 'Không có đơn tồn đọng';
    }

    if (elApproved) elApproved.textContent = approvedCount;

    // 7-day Mini SVG Sparkline from real bookings
    const scopedBookings = (isTechnician && techId)
      ? (BookingData.bookings || []).filter(b => b.tech_id === techId)
      : (BookingData.bookings || []);
    const sparkCounts = [];
    for (let offset = 6; offset >= 0; offset--) {
      const d = new Date(now);
      d.setDate(now.getDate() - offset);
      const dKey = BookingData.formatDateStr(d);
      const dayTotal = scopedBookings.filter(b =>
        b.status !== 'CANCELLED' &&
        b.status !== 'REJECTED' &&
        (b.booking_date || '') <= dKey &&
        (b.end_date || b.booking_date || '') >= dKey
      ).length;
      sparkCounts.push(dayTotal);
    }
    const weekTotal = sparkCounts.reduce((sum, n) => sum + n, 0);
    if (elApprovedSub) {
      elApprovedSub.textContent = `30 ngày · ${weekTotal} lượt 7 ngày qua`;
    }
    if (sparklineEl) {
      const maxS = Math.max(...sparkCounts, 1);
      const pts = sparkCounts.map((val, i) => {
        const sx = Math.round((i / 6) * 66) + 3;
        const sy = Math.round(21 - (val / maxS) * 16);
        return [sx, sy];
      });
      const polyPoints = pts.map(p => `${p[0]},${p[1]}`).join(' ');
      const areaPath = `M${pts[0][0]},23 L${pts.map(p => `${p[0]},${p[1]}`).join(' L')} L${pts[pts.length - 1][0]},23 Z`;
      const lastPt = pts[pts.length - 1];
      sparklineEl.innerHTML = `
        <svg viewBox="0 0 72 24" class="w-full h-full overflow-visible" aria-hidden="true">
          <path d="${areaPath}" fill="#10b981" fill-opacity="0.1" />
          <polyline fill="none" stroke="#10b981" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" points="${polyPoints}" />
          <circle cx="${lastPt[0]}" cy="${lastPt[1]}" r="2.2" fill="#059669" />
        </svg>
      `;
    }

    if (canViewUsers) {
      const usersList = BookingData.users || [];
      const adminC = usersList.filter(u => u.role === 'admin').length;
      const appC = usersList.filter(u => u.role === 'approver').length;
      const reqC = usersList.filter(u => u.role === 'requester').length;
      if (elUsers) elUsers.textContent = totalUsers;
      if (elUsersLabel) elUsersLabel.textContent = 'Thành viên';
      if (elUsersSub) elUsersSub.textContent = `${adminC} Admin · ${appC} Vận hành · ${reqC} PM`;
      if (avatarStackEl) {
        const previewUsers = usersList.slice(0, 4);
        const extraUsers = usersList.length - previewUsers.length;
        avatarStackEl.innerHTML = previewUsers.map(u => {
          const initials = (u.full_name || 'U').trim().split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'U';
          return u.avatar
            ? `<img src="${u.avatar}" alt="${u.full_name || ''}" class="w-6 h-6 rounded-full object-cover ring-2 ring-white flex-shrink-0" title="${u.full_name || u.email || ''}">`
            : `<span class="w-6 h-6 rounded-full bg-slate-100 text-slate-700 font-semibold text-[9px] flex items-center justify-center ring-2 ring-white flex-shrink-0" title="${u.full_name || u.email || ''}">${initials}</span>`;
        }).join('') + (extraUsers > 0 ? `<span class="w-6 h-6 rounded-full bg-slate-900 text-white font-semibold text-[9px] flex items-center justify-center ring-2 ring-white flex-shrink-0">+${extraUsers}</span>` : '');
      }
      if (cardUsers) cardUsers.setAttribute('onclick', "BookingUI.switchTab('users')");
    } else if (isTechnician) {
      if (elUsers) elUsers.textContent = myActiveShiftsCount;
      if (elUsersLabel) elUsersLabel.textContent = 'Tổng task của bạn';
      if (elUsersSub) elUsersSub.textContent = 'Task được phân công';
      if (avatarStackEl) avatarStackEl.innerHTML = '';
      if (cardUsers) cardUsers.setAttribute('onclick', "BookingUI.switchTab('my-bookings')");
    } else {
      if (elUsers) elUsers.textContent = myBookings.length;
      if (elUsersLabel) elUsersLabel.textContent = 'Đơn đã tạo';
      if (elUsersSub) elUsersSub.textContent = 'Lịch sử đặt lịch';
      if (avatarStackEl) avatarStackEl.innerHTML = '';
      if (cardUsers) cardUsers.setAttribute('onclick', "BookingUI.switchTab('my-bookings')");
    }

    // 3b. Dynamic Technician Dots (Truthful data matching active technicians)

    const dotsContainer = document.getElementById('overview-stat-tech-dots');
    if (dotsContainer) {
      const activeTechList = (BookingData.technicians || []).filter(t => t.is_active !== false);
      if (activeTechList.length > 0) {
        dotsContainer.innerHTML = activeTechList.map(t => {
          const isBusy = busyTodayTechIds.has(t.tech_id);
          const barColor = isBusy ? 'bg-amber-400' : 'bg-emerald-500';
          return `<span class="w-1.5 h-2.5 rounded-[2px] ${barColor} transition-colors" title="${t.name}: ${isBusy ? 'Đang làm task' : 'Sẵn sàng'}"></span>`;
        }).join('');
      } else {
        dotsContainer.innerHTML = '<span class="w-1.5 h-2.5 rounded-[2px] bg-slate-200"></span>';
      }
    }

    // 4. Operational Health Legend & Dynamic Interactive Bar Chart
    const elLegOverdue = document.getElementById('overview-legend-overdue');
    const elLegPending = document.getElementById('overview-legend-pending');
    const elLegAvail = document.getElementById('overview-legend-available');
    const elChartTotal = document.getElementById('overview-chart-total-count');
    const elChartYearBadge = document.getElementById('overview-chart-year-badge');
    const elTechHeadline = document.getElementById('overview-total-technicians-headline');

    const overdueBookingsList = BookingData.getOverdueTasks(isTechnician ? techId : null);
    if (elLegOverdue) elLegOverdue.textContent = `${overdueBookingsList.length} task`;
    if (elLegPending) elLegPending.textContent = `${pendingCount} task`;
    if (elLegAvail) elLegAvail.textContent = `${availableTechs} kỹ sư`;
    if (elTechHeadline) elTechHeadline.textContent = totalTechs;

    // Sync active chart range pill button state ('7d' Bar | '30d' Line)
    const chartRange = this.overviewChartRange === '30d' ? '30d' : '7d';
    this.ensureOverviewChartObserver();
    document.querySelectorAll('[data-chart-range]').forEach(btn => {
      const isActiveRange = btn.getAttribute('data-chart-range') === chartRange;
      if (isActiveRange) {
        btn.className = 'min-h-[36px] sm:min-h-0 px-3 sm:px-2.5 py-1 rounded-lg bg-white text-slate-900 font-semibold shadow-2xs inline-flex items-center transition-colors cursor-pointer';
      } else {
        btn.className = 'min-h-[36px] sm:min-h-0 px-3 sm:px-2.5 py-1 rounded-lg text-slate-500 hover:text-slate-900 font-medium inline-flex items-center transition-colors cursor-pointer';
      }
    });

    // Dynamic Full-Width SVG Chart from real BookingData.bookings
    const chartContainer = document.getElementById('overview-chart-container');
    const chartSvg = document.getElementById('overview-chart-svg');
    const barsGroup = document.getElementById('overview-chart-bars-group');
    const gridGroup = document.getElementById('overview-chart-grid-group');

    const totalDays = chartRange === '30d' ? 30 : 7;
    const shortWeekDays = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    const daySeries = [];
    for (let offset = totalDays - 1; offset >= 0; offset--) {
      const d = new Date(now);
      d.setDate(now.getDate() - offset);
      const dKey = BookingData.formatDateStr(d);
      const count = scopedBookings.filter(b =>
        b.status !== 'CANCELLED' &&
        b.status !== 'REJECTED' &&
        (b.booking_date || '') <= dKey &&
        (b.end_date || b.booking_date || '') >= dKey
      ).length;
      const dd = d.getDate();
      const mm = d.getMonth() + 1;
      daySeries.push({
        dKey,
        count,
        isToday: offset === 0,
        shortDate: `${dd}/${mm}`,
        dayLabel: `${shortWeekDays[d.getDay()]} ${dd}/${mm}`
      });
    }

    const windowStartKey = daySeries[0]?.dKey || todayStr;
    const rangeUniqueTotal = scopedBookings.filter(b =>
      b.status !== 'CANCELLED' &&
      b.status !== 'REJECTED' &&
      (b.end_date || b.booking_date || '') >= windowStartKey &&
      (b.booking_date || '') <= todayStr
    ).length;
    const dayLoadSum = daySeries.reduce((sum, item) => sum + item.count, 0);

    if (elChartTotal) {
      elChartTotal.textContent = `${rangeUniqueTotal} task`;
    }
    if (elChartYearBadge) {
      elChartYearBadge.textContent = chartRange === '30d' ? '30 ngày qua · Biểu đồ đường' : '7 ngày qua · Biểu đồ cột';
    }

    // Measure actual width so SVG fills 100% of container without side gutters or text stretch
    const chartH = 176;
    const measuredW = Math.round((chartContainer && chartContainer.clientWidth) || (chartSvg && chartSvg.getBoundingClientRect().width) || 720);
    const chartW = measuredW > 120 ? measuredW : 720;
    this.overviewChartLastWidth = chartW;
    if (chartSvg) {
      chartSvg.setAttribute('viewBox', `0 0 ${chartW} ${chartH}`);
    }

    const baseLineY = 142;
    const topPadY = 22;
    const maxHeight = baseLineY - topPadY;
    const leftPad = 24;
    const plotXEnd = chartW - 2;
    const plotWidth = Math.max(plotXEnd - leftPad, 160);
    const rawMax = Math.max(...daySeries.map(item => item.count), 2);
    const maxCount = rawMax % 2 === 0 ? rawMax : rawMax + 1;

    if (gridGroup) {
      const midVal = Math.round(maxCount / 2);
      const midY = Math.round(baseLineY - maxHeight / 2);
      gridGroup.innerHTML = `
        <text x="0" y="${baseLineY + 3}" fill="#94a3b8" font-size="10" font-family="Inter, sans-serif" font-weight="500">0</text>
        <line x1="${leftPad}" y1="${baseLineY}" x2="${plotXEnd}" y2="${baseLineY}" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3 3" />
        <text x="0" y="${midY + 3}" fill="#94a3b8" font-size="10" font-family="Inter, sans-serif" font-weight="500">${midVal}</text>
        <line x1="${leftPad}" y1="${midY}" x2="${plotXEnd}" y2="${midY}" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3 3" />
        <text x="0" y="${topPadY + 3}" fill="#94a3b8" font-size="10" font-family="Inter, sans-serif" font-weight="500">${maxCount}</text>
        <line x1="${leftPad}" y1="${topPadY}" x2="${plotXEnd}" y2="${topPadY}" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3 3" />
      `;
    }

    if (barsGroup) {
      let chartHtml = '';

      if (chartRange === '7d') {
        // 7-DAY FULL-WIDTH BAR CHART
        const slotW = plotWidth / daySeries.length;
        const barWidth = Math.min(48, Math.max(20, Math.round(slotW * 0.44)));
        const useCompactLabel = chartW < 480;

        daySeries.forEach((item, idx) => {
          const centerX = leftPad + idx * slotW + slotW / 2;
          const x = Math.round(centerX - barWidth / 2);
          const barHeight = item.count > 0 ? Math.max(Math.round((item.count / maxCount) * maxHeight), 10) : 5;
          const y = baseLineY - barHeight;
          const hitX = Math.round(centerX - slotW / 2);
          const pillW = 84;
          const pillX = Math.min(Math.max(Math.round(centerX - pillW / 2), leftPad), chartW - pillW);
          const pillY = Math.max(y - 26, 2);
          const pillTextX = pillX + pillW / 2;
          const pillTextY = pillY + 13;
          const xLabel = item.isToday ? 'Hôm nay' : (useCompactLabel ? item.shortDate : item.dayLabel);

          if (item.isToday) {
            chartHtml += `
              <g class="group cursor-pointer">
                <rect x="${hitX}" y="0" width="${Math.ceil(slotW)}" height="${baseLineY + 16}" fill="transparent" />
                <line x1="${centerX}" y1="${topPadY}" x2="${centerX}" y2="${baseLineY}" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="2 2" class="opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none" />
                <rect x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" rx="6" fill="#10b981" style="animation-delay: ${idx * 28}ms" class="k-bar-enter group-hover:fill-[#059669] transition-colors" />
                <text x="${centerX}" y="${Math.max(y - 7, 13)}" fill="#059669" font-size="10.5" font-family="Plus Jakarta Sans, Inter, sans-serif" font-weight="700" text-anchor="middle" class="group-hover:opacity-0 transition-opacity duration-150">${item.count}</text>
                <g class="opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none">
                  <rect x="${pillX}" y="${pillY}" width="${pillW}" height="19" rx="9.5" fill="#0f172a" />
                  <text x="${pillTextX}" y="${pillTextY}" fill="#ffffff" font-size="10" font-family="Plus Jakarta Sans, Inter, sans-serif" font-weight="600" text-anchor="middle">${item.count} task · ${item.shortDate}</text>
                </g>
              </g>
            `;
          } else {
            chartHtml += `
              <g class="group cursor-pointer">
                <rect x="${hitX}" y="0" width="${Math.ceil(slotW)}" height="${baseLineY + 16}" fill="transparent" />
                <line x1="${centerX}" y1="${topPadY}" x2="${centerX}" y2="${baseLineY}" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="2 2" class="opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none" />
                <rect x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" rx="5" fill="${item.count > 0 ? 'url(#orvenDiagonalHatch)' : '#f1f5f9'}" stroke="${item.count > 0 ? '#cbd5e1' : '#e2e8f0'}" stroke-width="1" style="animation-delay: ${idx * 28}ms" class="k-bar-enter group-hover:stroke-slate-400 transition-colors" />
                ${item.count > 0 ? `<text x="${centerX}" y="${Math.max(y - 7, 13)}" fill="#475569" font-size="10" font-family="Plus Jakarta Sans, Inter, sans-serif" font-weight="600" text-anchor="middle" class="group-hover:opacity-0 transition-opacity duration-150">${item.count}</text>` : ''}
                <g class="opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none">
                  <rect x="${pillX}" y="${pillY}" width="${pillW}" height="19" rx="9.5" fill="#0f172a" />
                  <text x="${pillTextX}" y="${pillTextY}" fill="#ffffff" font-size="10" font-family="Plus Jakarta Sans, Inter, sans-serif" font-weight="600" text-anchor="middle">${item.count} task · ${item.shortDate}</text>
                </g>
              </g>
            `;
          }

          chartHtml += `
            <text x="${centerX}" y="162" fill="${item.isToday ? '#0f172a' : '#94a3b8'}" font-size="11" font-family="Inter, sans-serif" font-weight="${item.isToday ? '600' : '500'}" text-anchor="middle">${xLabel}</text>
          `;
        });
      } else {
        // 30-DAY FULL-WIDTH LINE / SOFT AREA CHART
        const innerXPad = 6;
        const spanW = Math.max(plotWidth - innerXPad * 2, 120);
        const stepX = spanW / (daySeries.length - 1);
        const pts = daySeries.map((item, idx) => {
          const px = Math.round((leftPad + innerXPad + idx * stepX) * 10) / 10;
          const py = Math.round((baseLineY - (item.count / maxCount) * maxHeight) * 10) / 10;
          return { ...item, idx, x: px, y: py };
        });

        const linePath = `M${pts.map(p => `${p.x},${p.y}`).join(' L')}`;
        const areaPath = `M${pts[0].x},${baseLineY} L${pts.map(p => `${p.x},${p.y}`).join(' L')} L${pts[pts.length - 1].x},${baseLineY} Z`;

        chartHtml += `
          <path d="${areaPath}" fill="url(#overviewChartAreaGrad)" class="k-area-fade pointer-events-none" />
          <path d="${linePath}" fill="none" stroke="#10b981" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="k-area-fade pointer-events-none" />
        `;

        // Interactive hover hit-strips + active node tooltip per day
        const tickIndices = new Set([0, 5, 10, 15, 20, 25, 29]);
        pts.forEach(p => {
          const hitW = Math.max(stepX, 8);
          const hitX = Math.round((p.x - hitW / 2) * 10) / 10;
          const pillW = 88;
          const pillX = Math.min(Math.max(Math.round(p.x - pillW / 2), leftPad), chartW - pillW);
          const pillY = Math.max(Math.round(p.y) - 28, 2);

          chartHtml += `
            <g class="group cursor-pointer">
              <rect x="${hitX}" y="0" width="${hitW}" height="${baseLineY + 16}" fill="transparent" />
              <line x1="${p.x}" y1="${topPadY}" x2="${p.x}" y2="${baseLineY}" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="2 2" class="opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              ${p.isToday
                ? `<circle cx="${p.x}" cy="${p.y}" r="4" fill="#10b981" stroke="#ffffff" stroke-width="2" class="pointer-events-none" />`
                : (p.count > 0 ? `<circle cx="${p.x}" cy="${p.y}" r="2.2" fill="#10b981" stroke="#ffffff" stroke-width="1" class="group-hover:opacity-0 transition-opacity pointer-events-none" />` : '')}
              <circle cx="${p.x}" cy="${p.y}" r="4.5" fill="#059669" stroke="#ffffff" stroke-width="2" class="opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              <g class="opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <rect x="${pillX}" y="${pillY}" width="${pillW}" height="19" rx="9.5" fill="#0f172a" />
                <text x="${pillX + pillW / 2}" y="${pillY + 13}" fill="#ffffff" font-size="10" font-family="Plus Jakarta Sans, Inter, sans-serif" font-weight="600" text-anchor="middle">${p.shortDate}: ${p.count} task</text>
              </g>
            </g>
          `;

          if (tickIndices.has(p.idx)) {
            const anchor = p.idx === 0 ? 'start' : (p.idx === 29 ? 'end' : 'middle');
            const xTxt = p.idx === 0 ? leftPad : (p.idx === 29 ? plotXEnd : p.x);
            const txtLabel = p.isToday ? 'Hôm nay' : p.shortDate;
            chartHtml += `
              <text x="${xTxt}" y="162" fill="${p.isToday ? '#0f172a' : '#94a3b8'}" font-size="10.5" font-family="Inter, sans-serif" font-weight="${p.isToday ? '600' : '500'}" text-anchor="${anchor}">${txtLabel}</text>
            `;
          }
        });
      }

      barsGroup.innerHTML = chartHtml;
    }

    const techRosterEl = document.getElementById('overview-tech-roster');
    const techCountBadge = document.getElementById('overview-tech-count-badge');
    if (techRosterEl) {
      const activeTechs = (BookingData.technicians || []).filter(t => t.is_active !== false);
      if (techCountBadge) {
        techCountBadge.textContent = `${availableTechs}/${totalTechs} sẵn sàng`;
      }

      if (activeTechs.length === 0) {
        techRosterEl.innerHTML = `
          <div class="py-2 px-2 text-center w-full text-slate-400 text-xs">
            Chưa có thông tin kỹ sư hôm nay
          </div>
        `;
      } else {
        techRosterEl.innerHTML = activeTechs.map(t => {
          const todayBooking = BookingData.bookings.find(b => 
            String(b.tech_id) === String(t.tech_id) &&
            b.booking_date <= todayStr && (b.end_date || b.booking_date) >= todayStr &&
            b.status !== 'CANCELLED' && b.status !== 'REJECTED'
          );

          const isOff = todayBooking && (/off|nghỉ|leave/i.test(todayBooking.title || '') || todayBooking.type === 'OFF');
          const isBusy = Boolean(todayBooking) && !isOff;
          const statusDot = isOff 
            ? 'bg-slate-400' 
            : (isBusy ? 'bg-amber-400 animate-pulse' : 'bg-emerald-500');
          const statusText = isOff 
            ? 'Nghỉ phép (OFF)' 
            : (isBusy ? (todayBooking.location || todayBooking.title || 'Đang làm task') : 'Sẵn sàng');

          const avatarUrl = t.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name || 'KS')}&background=0f172a&color=fff&bold=true`;

          return `
            <div onclick="BookingUI.openBookingModal('${t.tech_id}')" class="flex-shrink-0 flex items-center gap-2 p-1.5 pr-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-100 hover:border-slate-200 transition-colors cursor-pointer group" title="${t.name} • ${statusText} (Nhấn để giao việc nhanh)">
              <div class="relative flex-shrink-0">
                <img src="${avatarUrl}" alt="${t.name}" class="w-7 h-7 rounded-full object-cover border border-white">
                <span class="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ${statusDot} ring-2 ring-white"></span>
              </div>
              <div class="min-w-0">
                <h4 class="text-xs font-semibold text-slate-800 truncate leading-tight group-hover:text-slate-900">${t.name}</h4>
                <p class="text-[10px] text-slate-400 truncate leading-none mt-0.5">${statusText}</p>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    // 5. Urgent Action Stream (Pure White Editorial Split-Line Rows — Zero Nested Boxes / Zero Empty Grid Holes)
    const urgentStreamContainer = document.getElementById('overview-urgent-stream-container');
    if (urgentStreamContainer) {
      const pendingApprovalList = canViewApproval
        ? BookingData.bookings.filter(b => b.status === 'PENDING').slice(0, 3)
        : [];

      const hasUrgentItems = pendingApprovalList.length > 0;

      if (!hasUrgentItems) {
        urgentStreamContainer.classList.add('hidden');
        urgentStreamContainer.innerHTML = '';
      } else {
        urgentStreamContainer.classList.remove('hidden');
        urgentStreamContainer.innerHTML = `
          <div class="px-4 sm:px-6 pb-3 flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              <span class="w-5 h-5 rounded-full bg-amber-100 text-amber-800 inline-flex items-center justify-center flex-shrink-0 text-[11px] font-bold font-display tabular-nums">
                ${pendingCount}
              </span>
              <h3 class="text-[14px] sm:text-[15px] font-semibold font-display text-slate-900 truncate">
                Cần phê duyệt ngay
              </h3>
              <span class="hidden sm:inline text-xs text-slate-400 font-normal flex-shrink-0">· Xử lý nhanh 1 chạm</span>
            </div>
            <button onclick="BookingUI.switchTab('approval')" class="text-xs font-medium text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap flex-shrink-0">
              <span>Xem tất cả (${pendingCount})</span>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
            </button>
          </div>

          <div class="divide-y divide-slate-100 border-t border-slate-100">
            ${pendingApprovalList.map(b => {
              const tech = BookingData.technicians.find(t => t.tech_id === b.tech_id);
              const reqUser = (BookingData.users || []).find(u => (u.email || '').toLowerCase() === (b.requester_email || b.created_by || '').toLowerCase());
              const reqName = BookingData.cleanUserName(reqUser?.full_name || b.requester_name || b.created_by || 'Người yêu cầu');
              const bStart = b.booking_date;
              const bEnd = b.end_date || b.booking_date;
              const dateDisplay = bStart === bEnd ? BookingUI.formatDateDisplay(bStart) : `${BookingUI.formatDateDisplay(bStart)} → ${BookingUI.formatDateDisplay(bEnd)}`;
              const timeRange = (b.start_time && b.end_time) ? `${b.start_time.slice(0, 5)}–${b.end_time.slice(0, 5)}` : '08:00–17:00';

              const techName = tech ? tech.name : 'Chưa gán kỹ sư';
              const showArrow = tech && reqName.toLowerCase() !== techName.toLowerCase();
              return `
                <div onclick="BookingUI.openDetailModal('${b.booking_id}')" class="px-5 sm:px-6 py-3.5 hover:bg-slate-50/70 active:bg-slate-100/70 transition-colors cursor-pointer flex items-center justify-between gap-3 group">
                  <div class="min-w-0 flex-1 space-y-1">
                    <div class="flex items-center gap-2 flex-wrap">
                      ${this.renderStatusDot(b)}
                      <span class="text-slate-300">·</span>
                      <span class="text-[11px] font-mono text-slate-500 tabular-nums">${dateDisplay} • ${timeRange}</span>
                    </div>
                    <h4 class="text-[13.5px] sm:text-sm font-semibold text-slate-900 truncate" title="${b.title}">${b.title}</h4>
                    <div class="flex items-center gap-1.5 text-[11.5px] text-slate-500 truncate">
                      ${showArrow ? `<span class="truncate">${reqName}</span><span class="text-slate-300">→</span><span class="font-medium text-slate-800 truncate">${techName}</span>` : `<span class="font-medium text-slate-700 truncate">${techName}</span>`}
                      ${b.location ? `<span class="text-slate-300">•</span><span class="text-slate-400 truncate">${b.location}</span>` : ''}
                    </div>
                  </div>

                  <span class="lg:hidden shrink-0">${Lucide.chevronRight}</span>
                  <div class="hidden lg:flex items-center gap-1.5 shrink-0" onclick="event.stopPropagation()">
                    <button type="button" onclick="BookingUI.openDetailModal('${b.booking_id}')" class="h-8 px-3 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 text-xs font-medium inline-flex items-center justify-center transition-colors cursor-pointer">
                      Chi tiết
                    </button>
                    <button type="button" onclick="BookingUI.handleApprove('${b.booking_id}')" class="w-8 h-8 rounded-xl bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white inline-flex items-center justify-center transition-colors cursor-pointer shadow-2xs" title="Duyệt" aria-label="Duyệt">
                      ${Lucide.check}
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      }
    }

    // Role-Aware Quick Access compatibility hook
    const quickMod2 = document.getElementById('overview-quick-mod-approval');
    if (quickMod2) {
      quickMod2.setAttribute('onclick', canViewApproval ? "BookingUI.switchTab('approval')" : "BookingUI.switchTab('my-bookings')");
    }

    const canAccessEvents = BookingData.isSuperAdmin() || BookingData.hasPermission('access_events');
    const cardApproved = document.getElementById('overview-card-approved');
    const cardEvents = document.getElementById('overview-card-events');
    if (cardEvents && cardApproved) {
      cardEvents.classList.toggle('hidden', !canAccessEvents);
      cardEvents.classList.toggle('flex', canAccessEvents);
      cardApproved.classList.toggle('hidden', canAccessEvents);
    }

    if (canAccessEvents && window.EventsData) {
      const evList = EventsData.events || [];
      const latestEv = evList[0] || null;
      const evRateEl = document.getElementById('overview-stat-events-rate');
      const evBadgeEl = document.getElementById('overview-stat-events-badge');
      const evBarEl = document.getElementById('overview-events-progress-bar');
      const evSubEl = document.getElementById('overview-stat-events-sub');
      if (latestEv) {
        const evSum = EventsData.getEventSummary(latestEv.event_id);
        if (evRateEl) evRateEl.textContent = `${evSum.contactRate}%`;
        if (evBadgeEl) evBadgeEl.textContent = `${evList.length} sự kiện`;
        if (evBarEl) evBarEl.style.width = `${evSum.contactRate}%`;
        if (evSubEl) evSubEl.textContent = evSum.dueCallbacks > 0 ? `${evSum.dueCallbacks} hẹn gọi đến giờ • ${latestEv.title}` : latestEv.title;
        if (cardEvents) cardEvents.setAttribute('onclick', `EventsUI.openEventInTab('${latestEv.event_id}', 'event-calls')`);
      } else {
        if (evRateEl) evRateEl.textContent = '0';
        if (evBadgeEl) evBadgeEl.textContent = '0 sự kiện';
        if (evBarEl) evBarEl.style.width = '0%';
        if (evSubEl) evSubEl.textContent = 'Chưa có sự kiện nào';
        if (cardEvents) cardEvents.setAttribute('onclick', "BookingUI.switchTab('event-list')");
      }
      this.renderOverviewEventsHome();
    } else {
      const evHome = document.getElementById('overview-events-home-container');
      if (evHome) evHome.classList.add('hidden');
    }

    // 6. Orven "Operational Signals" Structured 12-Column List
    const shiftsContainer = document.getElementById('overview-shifts-list');
    const shiftsTitleEl = document.getElementById('overview-shifts-title');
    const shiftsSubEl = document.getElementById('overview-shifts-subtitle');
    const shiftsHeaderStrip = document.getElementById('overview-shifts-header-strip');
    if (shiftsTitleEl) {
      shiftsTitleEl.textContent = isTechnician ? 'Task của bạn hôm nay' : 'Task & yêu cầu gần đây';
    }
    if (!shiftsContainer) return;

    const overdueBookings = BookingData.getOverdueTasks(isTechnician ? techId : null);

    const upcomingBookings = BookingData.bookings
      .filter(b => {
        if (b.status === 'CANCELLED' || b.status === 'REJECTED') return false;
        if (isTechnician && techId && b.tech_id !== techId) return false;
        return (b.end_date || b.booking_date) >= todayStr;
      })
      .sort((a, b) => a.booking_date.localeCompare(b.booking_date));

    const combinedBookings = [...overdueBookings];
    upcomingBookings.forEach(b => {
      if (!combinedBookings.some(x => String(x.booking_id) === String(b.booking_id))) {
        combinedBookings.push(b);
      }
    });

    let isShowingRecentFallback = false;
    if (combinedBookings.length === 0) {
      const recentBookings = BookingData.bookings
        .filter(b => {
          if (b.status === 'CANCELLED' || b.status === 'REJECTED') return false;
          if (isTechnician && techId && b.tech_id !== techId) return false;
          return true;
        })
        .sort((a, b) => (b.booking_date || '').localeCompare(a.booking_date || ''))
        .slice(0, 5);
      if (recentBookings.length > 0) {
        combinedBookings.push(...recentBookings);
        isShowingRecentFallback = true;
      }
    }

    if (shiftsSubEl) {
      shiftsSubEl.textContent = isShowingRecentFallback ? 'Gần đây nhất' : 'Trực tiếp';
    }

    const displayList = combinedBookings.slice(0, 5);

    if (shiftsHeaderStrip) {
      shiftsHeaderStrip.classList.add('hidden');
      shiftsHeaderStrip.classList.toggle('lg:grid', displayList.length > 0);
      shiftsHeaderStrip.classList.toggle('lg:hidden', displayList.length === 0);
    }

    if (displayList.length === 0) {
      shiftsContainer.innerHTML = `
        <div class="py-6 px-4 text-center">
          <p class="text-xs font-medium text-slate-500">${isTechnician ? 'Bạn chưa có task nào được phân công' : 'Chưa có dữ liệu lịch trực'}</p>
        </div>
      `;
      return;
    }

    const alertBannerHtml = overdueBookings.length > 0 ? `
      <div class="px-5 py-3 bg-rose-50/70 border-b border-rose-100 flex items-center justify-between gap-3">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="w-7 h-7 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
          </span>
          <div class="min-w-0">
            <h4 class="text-xs font-semibold text-rose-900 truncate">Có ${overdueBookings.length} task đã qua ngày cần hoàn thành</h4>
            <p class="text-[11px] text-rose-700/80 truncate hidden sm:block">Các task đã tới hạn nhưng chưa xác nhận hoàn tất.</p>
          </div>
        </div>
        <button type="button" onclick="BookingUI.openDetailModal('${overdueBookings[0].booking_id}')" class="min-h-[38px] sm:min-h-0 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium shrink-0 transition-colors cursor-pointer shadow-2xs whitespace-nowrap inline-flex items-center">
          Hoàn tất ngay
        </button>
      </div>
    ` : '';

    shiftsContainer.innerHTML = alertBannerHtml + displayList.map(b => {
      const tech = BookingData.technicians.find(t => t.tech_id === b.tech_id);
      const isOverdue = BookingData.isPendingCompletion(b);
      const isCompleted = b.status === 'COMPLETED';
      const isApproved = b.status === 'APPROVED';
      const isInProgress = b.status === 'IN_PROGRESS';
      const bDurationStr = b.end_date && b.end_date !== b.booking_date
        ? `${this.formatDateDisplay(b.booking_date)} → ${this.formatDateDisplay(b.end_date)}`
        : this.formatDateDisplay(b.booking_date);
      const timeRange = b.start_time ? `${b.start_time.slice(0, 5)}–${(b.end_time || '').slice(0, 5) || '17:00'}` : 'Cả ngày';

      const statusBadgeHtml = this.renderStatusDot(b, isOverdue);

      const techAvatarHtml = tech?.avatar
        ? `<img src="${tech.avatar}" alt="${tech.name}" class="w-5 h-5 rounded-full object-cover flex-shrink-0">`
        : `<span class="w-5 h-5 rounded-full bg-slate-100 text-slate-800 text-[9px] font-semibold flex items-center justify-center flex-shrink-0">${(tech?.name || 'KS').slice(0, 1)}</span>`;

      return `
        <div onclick="BookingUI.openDetailModal('${b.booking_id}')" class="px-4 sm:px-5 py-3.5 grid grid-cols-[1fr_auto] lg:grid-cols-12 items-start lg:items-center gap-x-3 gap-y-2 lg:gap-3 hover:bg-slate-50/70 transition-colors cursor-pointer group ${isOverdue ? 'bg-rose-50/20' : ''}">
          <!-- Task & Location (Mobile Row 1 Left | Desktop Col 1-5) -->
          <div class="lg:col-span-5 lg:order-1 min-w-0">
            <p class="text-[13px] font-semibold text-slate-900 truncate group-hover:text-slate-950 leading-snug">${b.title}</p>
            <p class="text-[11px] text-slate-400 truncate mt-0.5">${b.location || b.booking_id}</p>
          </div>

          <!-- Status Pill (Mobile Row 1 Right | Desktop Col 8-9) -->
          <div class="lg:col-span-2 lg:order-3 flex items-center justify-self-end lg:justify-self-start pt-0.5 lg:pt-0">
            ${statusBadgeHtml}
          </div>

          <!-- Technician (Mobile Row 2 Left | Desktop Col 10-11) -->
          <div class="lg:col-span-2 lg:order-4 flex items-center gap-2 min-w-0">
            ${techAvatarHtml}
            <span class="text-xs font-medium text-slate-700 truncate">${tech ? tech.name : b.tech_id}</span>
          </div>

          <!-- Date & Time (Mobile Row 2 Right | Desktop Col 6-7) -->
          <div class="lg:col-span-2 lg:order-2 flex items-center justify-self-end lg:justify-self-start gap-1.5 text-xs text-slate-600 text-right lg:text-left tabular-nums">
            <svg class="hidden lg:block w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke-width="1.8"/><path stroke-linecap="round" stroke-width="1.8" d="M12 6v6l4 2"/></svg>
            <div class="flex items-center gap-1.5 lg:block min-w-0">
              <span class="font-medium text-slate-600 lg:text-slate-700 text-[11px] lg:text-xs leading-tight whitespace-nowrap">${bDurationStr}</span>
              <span class="text-slate-300 lg:hidden">•</span>
              <span class="text-[10.5px] text-slate-400 font-mono leading-tight whitespace-nowrap lg:block">${timeRange}</span>
            </div>
          </div>

          <!-- Hover-Emphasized Action (+) Button (Desktop Col 12) -->
          <div class="hidden lg:flex lg:col-span-1 lg:order-5 justify-end">
            <button type="button" onclick="event.stopPropagation(); BookingUI.openDetailModal('${b.booking_id}')" class="w-7 h-7 rounded-lg bg-slate-100 text-slate-500 group-hover:bg-slate-900 group-hover:text-white flex items-center justify-center transition-[transform,opacity,colors] active:scale-95 cursor-pointer shrink-0" title="Xem chi tiết task">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>
            </button>
          </div>
        </div>
      `;
    }).join('');
  },

  updateCounters() {
    const user = BookingData.currentUser;
    const userRole = user?.role;
    const isTechnician = userRole === 'technician' || Boolean(user?.is_technician);
    const techId = user?.tech_id || null;
    const isApprover = userRole === 'approver' || userRole === 'admin' || userRole === 'manager';
    const userEmailLower = (user?.email || '').toLowerCase().trim();
    const scopedBookings = isTechnician
      ? (BookingData.bookings || []).filter(b => Boolean(techId) && b.tech_id === techId)
      : (BookingData.bookings || []);
    const pendingCount = scopedBookings.filter(b => b.status === 'PENDING').length;
    const approvedCount = scopedBookings.filter(b => b.status === 'APPROVED' || b.status === 'COMPLETED').length;
    const totalCount = scopedBookings.filter(b => b.status !== 'CANCELLED' && b.status !== 'REJECTED').length;
    const myBookings = isTechnician
      ? scopedBookings
      : (BookingData.bookings || []).filter(b =>
          ((b.requester_email || '').toLowerCase().trim() === userEmailLower) ||
          ((b.created_by || '').toLowerCase().trim() === userEmailLower)
        );
    const dispatchHistoryCount = isApprover ? (BookingData.bookings || []).length : myBookings.length;
    const totalTechs = (BookingData.technicians || []).length;
    const activeTechs = (BookingData.technicians || []).filter(t => t.is_active).length;

    // Sidebar badges
    const pendingBadge = document.getElementById('sidebar-pending-badge');
    if (pendingBadge) {
      pendingBadge.textContent = pendingCount;
      pendingBadge.classList.toggle('hidden', pendingCount === 0);
    }

    // Technician tab stats
    const techStatTotal = document.getElementById('tech-stat-total');
    if (techStatTotal) techStatTotal.textContent = totalTechs;

    const techStatActive = document.getElementById('tech-stat-active');
    if (techStatActive) techStatActive.textContent = activeTechs;

    const techStatShifts = document.getElementById('tech-stat-shifts');
    if (techStatShifts) techStatShifts.textContent = totalCount;

    // Card 1 Metrics Strip
    const metricTotal = document.getElementById('metric-total-shifts');
    const metricApproved = document.getElementById('metric-approved-shifts');
    const metricPending = document.getElementById('metric-pending-shifts');

    if (metricTotal) metricTotal.textContent = totalCount;
    if (metricApproved) metricApproved.textContent = approvedCount;
    if (metricPending) metricPending.textContent = pendingCount;
  },

  renderOverviewEventsHome() {
    const container = document.getElementById('overview-events-home-container');
    if (!container || !window.EventsData) return;
    const evList = EventsData.events || [];
    if (!evList.length) {
      container.classList.add('hidden');
      container.innerHTML = '';
      return;
    }

    const latestEv = evList[0];
    const sum = EventsData.getEventSummary(latestEv.event_id);
    const dueRows = (EventsData.getEventRoster(latestEv.event_id) || [])
      .filter(r => r.rsvp_status === 'HEN_GOI_LAI' && r.callback_at && new Date(r.callback_at) <= new Date())
      .slice(0, 3);

    container.classList.remove('hidden');
    container.innerHTML = `
      <div class="px-5 sm:px-6 pb-3 flex items-center justify-between gap-2">
        <div class="flex items-center gap-2 min-w-0">
          <h3 class="text-[14px] sm:text-[15px] font-semibold font-display text-slate-900 truncate">Sự kiện &amp; Gọi mời</h3>
          ${sum.dueCallbacks > 0 ? `<span class="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700"><span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>${sum.dueCallbacks} hẹn gọi</span>` : ''}
        </div>
        <button type="button" onclick="BookingUI.switchTab('event-list')" class="text-xs font-medium text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap shrink-0">
          <span>Tất cả (${evList.length})</span>
          ${Lucide.chevronRight}
        </button>
      </div>
      <div class="divide-y divide-slate-100 border-t border-slate-100">
        <div onclick="EventsUI.openEventInTab('${latestEv.event_id}', 'event-calls')" class="px-5 sm:px-6 py-3.5 hover:bg-slate-50/70 active:bg-slate-100/70 transition-colors cursor-pointer flex items-center justify-between gap-3">
          <div class="min-w-0 flex-1 space-y-0.5">
            <div class="flex items-center gap-2 text-[11px] text-slate-500">
              <span class="font-medium text-emerald-700">Mới nhất</span>
              <span class="text-slate-300">•</span>
              <span class="font-mono">${latestEv.event_date || ''}</span>
              <span class="text-slate-300">•</span>
              <span>Đã gọi ${sum.contacted}/${sum.totalInvited} (${sum.contactRate}%)</span>
            </div>
            <h4 class="text-sm font-semibold text-slate-900 truncate">${latestEv.title}</h4>
          </div>
          ${Lucide.chevronRight}
        </div>
        ${dueRows.map(r => {
          const g = r.guest || {};
          return `
            <div onclick="EventsUI.openEventInTab('${latestEv.event_id}', 'event-calls'); setTimeout(() => EventsUI.openCallModal('${r.id}', false), 120)" class="px-5 sm:px-6 py-3 hover:bg-slate-50/70 active:bg-slate-100/70 transition-colors cursor-pointer flex items-center justify-between gap-3">
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0"></span>
                  <span class="text-[13px] font-semibold text-slate-900 truncate">${g.full_name || 'Khách mời'}</span>
                  <span class="text-[11px] text-amber-700 font-medium shrink-0">Đến giờ gọi lại</span>
                </div>
                ${g.phone ? `<p class="text-[11px] font-mono text-slate-500 pl-3.5 mt-0.5">${g.phone}</p>` : ''}
              </div>
              ${Lucide.chevronRight}
            </div>
          `;
        }).join('')}
      </div>
    `;
  },

  renderNetworkErrorState(message = 'Không thể tải dữ liệu từ máy chủ.', retryExpr = 'BookingData.init()') {
    return `
      <div class="py-8 px-4 text-center">
        <p class="text-xs font-medium text-rose-600 mb-2">${message}</p>
        <button type="button" onclick="${retryExpr}" class="h-8 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium transition-colors cursor-pointer">
          Thử lại
        </button>
      </div>
    `;
  },
  });
}
