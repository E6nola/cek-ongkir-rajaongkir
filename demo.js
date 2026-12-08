(() => {
  const STORAGE_KEY = "cek_ongkir_demo_history_v1";

  const CITIES = [
    { id: "501", name: "Semarang", zone: "Jawa Tengah", lat: -6.97, lon: 110.42, islandFactor: 1.0 },
    { id: "114", name: "Jakarta Barat", zone: "DKI Jakarta", lat: -6.17, lon: 106.75, islandFactor: 1.0 },
    { id: "152", name: "Jakarta Pusat", zone: "DKI Jakarta", lat: -6.18, lon: 106.83, islandFactor: 1.0 },
    { id: "39", name: "Bandung", zone: "Jawa Barat", lat: -6.91, lon: 107.61, islandFactor: 1.0 },
    { id: "419", name: "Yogyakarta", zone: "DI Yogyakarta", lat: -7.79, lon: 110.36, islandFactor: 1.0 },
    { id: "78", name: "Surabaya", zone: "Jawa Timur", lat: -7.25, lon: 112.75, islandFactor: 1.05 },
    { id: "17", name: "Denpasar", zone: "Bali", lat: -8.65, lon: 115.22, islandFactor: 1.3 },
    { id: "278", name: "Medan", zone: "Sumatera Utara", lat: 3.59, lon: 98.67, islandFactor: 1.55 },
    { id: "327", name: "Palembang", zone: "Sumatera Selatan", lat: -2.99, lon: 104.76, islandFactor: 1.38 },
    { id: "254", name: "Makassar", zone: "Sulawesi Selatan", lat: -5.14, lon: 119.43, islandFactor: 1.65 },
    { id: "19", name: "Balikpapan", zone: "Kalimantan Timur", lat: -1.24, lon: 116.85, islandFactor: 1.6 }
  ];

  const COURIER_SERVICES = [
    { courier: "JNE", service: "JNE OKE", desc: "Ongkos Kirim Ekonomis", basePerKg: 9500, distFactor: 10, etdBase: 3, etdSpan: 2 },
    { courier: "JNE", service: "JNE REG", desc: "Layanan Reguler Nasional", basePerKg: 12000, distFactor: 13, etdBase: 2, etdSpan: 1 },
    { courier: "JNE", service: "JNE YES", desc: "Yakin Esok Sampai", basePerKg: 23000, distFactor: 18, etdBase: 1, etdSpan: 0 },
    { courier: "POS", service: "POS Reguler", desc: "Pos Kilat Khusus Domestik", basePerKg: 10000, distFactor: 11, etdBase: 2, etdSpan: 2 },
    { courier: "POS", service: "POS Nextday", desc: "Kiriman Ekspres H+1", basePerKg: 21000, distFactor: 16, etdBase: 1, etdSpan: 0 },
    { courier: "TIKI", service: "TIKI ECO", desc: "Tarif Hemat Antar Kota", basePerKg: 9000, distFactor: 10.5, etdBase: 3, etdSpan: 2 },
    { courier: "TIKI", service: "TIKI REG", desc: "Reguler Terjadwal", basePerKg: 12500, distFactor: 12.5, etdBase: 2, etdSpan: 1 },
    { courier: "TIKI", service: "TIKI ONS", desc: "Over Night Service", basePerKg: 24000, distFactor: 17.5, etdBase: 1, etdSpan: 0 },
    { courier: "SiCepat", service: "SiCepat HALU", desc: "Harga Mulai Lima Ribu", basePerKg: 8500, distFactor: 9.5, etdBase: 3, etdSpan: 1 },
    { courier: "SiCepat", service: "SiCepat REG", desc: "Layanan Reguler Cepat", basePerKg: 11500, distFactor: 12, etdBase: 2, etdSpan: 1 },
    { courier: "SiCepat", service: "SiCepat BEST", desc: "Besok Sampai Tujuan", basePerKg: 21500, distFactor: 16.5, etdBase: 1, etdSpan: 0 },
    { courier: "J&T", service: "J&T EZ", desc: "Reguler J&T Express", basePerKg: 11000, distFactor: 12, etdBase: 2, etdSpan: 1 },
    { courier: "J&T", service: "J&T Super", desc: "Prioritas Kiriman Kilat", basePerKg: 22500, distFactor: 17, etdBase: 1, etdSpan: 0 }
  ];

  const SEED_HISTORY = [
    {
      id: 1,
      originId: "501",
      destId: "114",
      actualGrams: 1200,
      volGrams: 1500,
      chargeableKg: 2,
      bestService: "SiCepat HALU",
      bestCost: 26000,
      savedAt: "Hari ini, 09:30"
    },
    {
      id: 2,
      originId: "39",
      destId: "78",
      actualGrams: 2400,
      volGrams: 1000,
      chargeableKg: 3,
      bestService: "TIKI ECO",
      bestCost: 48000,
      savedAt: "Hari ini, 10:15"
    }
  ];

  function loadHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(SEED_HISTORY);
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : structuredClone(SEED_HISTORY);
    } catch {
      return structuredClone(SEED_HISTORY);
    }
  }

  let history = loadHistory();
  let sortMode = "cheapest";
  let lastRates = [];
  let lastContext = null;

  function saveHistory() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }

  function formatRupiah(n) {
    return "Rp " + Math.round(n).toLocaleString("id-ID");
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      el.hidden = true;
    }, 2500);
  }

  function calcDistanceKm(a, b) {
    if (a.id === b.id) return 15;
    const toRad = (d) => (d * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(b.lat - a.lat);
    const dLon = toRad(b.lon - a.lon);
    const x =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
    return Math.max(25, Math.round(2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x))));
  }

  function populateCities() {
    const originSel = document.getElementById("originCity");
    const destSel = document.getElementById("destCity");
    const opts = CITIES.map((c) => `<option value="${c.id}">${escapeHtml(c.name)} (${escapeHtml(c.zone)})</option>`).join("");
    originSel.innerHTML = opts;
    destSel.innerHTML = opts;
    originSel.value = "501";
    destSel.value = "114";
  }

  function getWeightMetrics() {
    const actualGrams = Math.max(100, Number(document.getElementById("actualWeight").value) || 100);
    const l = Math.max(0, Number(document.getElementById("dimL").value) || 0);
    const w = Math.max(0, Number(document.getElementById("dimW").value) || 0);
    const h = Math.max(0, Number(document.getElementById("dimH").value) || 0);
    const volGrams = l > 0 && w > 0 && h > 0 ? Math.round(((l * w * h) / 6000) * 1000) : 0;
    const effectiveGrams = Math.max(actualGrams, volGrams);
    const chargeableKg = Math.max(1, Math.ceil(effectiveGrams / 1000));

    document.getElementById("wsActual").textContent = `${actualGrams.toLocaleString("id-ID")} g`;
    document.getElementById("wsVol").textContent = `${volGrams.toLocaleString("id-ID")} g`;
    document.getElementById("wsChargeable").textContent = `${chargeableKg} kg`;

    return { actualGrams, volGrams, effectiveGrams, chargeableKg, l, w, h };
  }

  function computeRates() {
    const origin = CITIES.find((c) => c.id === document.getElementById("originCity").value) || CITIES[0];
    const dest = CITIES.find((c) => c.id === document.getElementById("destCity").value) || CITIES[1];
    const courierFilter = document.getElementById("courierFilter").value;
    const weights = getWeightMetrics();
    const distanceKm = calcDistanceKm(origin, dest);
    const zoneMult = Math.max(origin.islandFactor, dest.islandFactor);

    const rawRates = COURIER_SERVICES.filter((s) => courierFilter === "all" || s.courier === courierFilter).map((s) => {
      const perKg = Math.round(((s.basePerKg + distanceKm * s.distFactor) * zoneMult) / 500) * 500;
      const totalCost = perKg * weights.chargeableKg;
      const extraDays = distanceKm > 900 ? 2 : distanceKm > 450 ? 1 : 0;
      const etdMin = s.etdBase + (s.etdSpan === 0 ? 0 : extraDays);
      const etdMax = etdMin + s.etdSpan;
      const etdLabel = etdMin === etdMax ? `${etdMin} hari` : `${etdMin}–${etdMax} hari`;
      return {
        ...s,
        perKg,
        totalCost,
        etdMin,
        etdLabel
      };
    });

    rawRates.sort((a, b) => {
      if (sortMode === "fastest") return a.etdMin - b.etdMin || a.totalCost - b.totalCost;
      return a.totalCost - b.totalCost || a.etdMin - b.etdMin;
    });

    lastRates = rawRates;
    lastContext = { origin, dest, distanceKm, weights };

    document.getElementById("routeTitle").textContent = `${origin.name} → ${dest.name}`;
    document.getElementById("routeMeta").textContent = `Estimasi jarak ~${distanceKm.toLocaleString("id-ID")} km · Berat tagih ${weights.chargeableKg} kg (${weights.effectiveGrams.toLocaleString("id-ID")} g)`;

    renderRates();
  }

  function renderRates() {
    const container = document.getElementById("rateCards");
    if (lastRates.length === 0) {
      container.innerHTML = `<div style="grid-column:1/-1;color:#64748b;">Tidak ada layanan kurir untuk filter ini.</div>`;
      return;
    }

    container.innerHTML = lastRates
      .map((rate, idx) => {
        const isBest = idx === 0;
        const bestLabel = sortMode === "fastest" ? "Tercepat" : "Termurah";
        return `
          <article class="rate-card ${isBest ? "is-best" : ""}">
            <div>
              <div class="rate-top">
                <span class="courier-tag">${escapeHtml(rate.courier)}</span>
                ${isBest ? `<span class="best-tag">${bestLabel}</span>` : ""}
              </div>
              <h3 class="service-name">${escapeHtml(rate.service)}</h3>
              <div class="service-desc">${escapeHtml(rate.desc)} · ${formatRupiah(rate.perKg)}/kg</div>
            </div>
            <div class="rate-bottom">
              <div>
                <div class="rate-price">${formatRupiah(rate.totalCost)}</div>
                <div class="rate-etd">Estimasi tiba: ${escapeHtml(rate.etdLabel)}</div>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" data-print-idx="${idx}">Cetak Estimasi</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderHistory() {
    const el = document.getElementById("historyList");
    document.getElementById("historyCount").textContent = `${history.length} rute`;
    if (history.length === 0) {
      el.innerHTML = `<div style="color:#64748b;font-size:12px;">Belum ada riwayat perbandingan rute tersimpan.</div>`;
      return;
    }

    el.innerHTML = history
      .map((h) => {
        const orig = CITIES.find((c) => c.id === h.originId);
        const dest = CITIES.find((c) => c.id === h.destId);
        return `
          <div class="history-item">
            <div>
              <div class="history-route">${escapeHtml(orig ? orig.name : h.originId)} &rarr; ${escapeHtml(dest ? dest.name : h.destId)}</div>
              <div class="history-sub">${h.chargeableKg} kg · Terbaik: <strong>${escapeHtml(h.bestService)}</strong> (${formatRupiah(h.bestCost)}) · ${escapeHtml(h.savedAt)}</div>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" data-load-history="${h.id}">Muat Ulang</button>
          </div>
        `;
      })
      .join("");
  }

  function openEstimateModal(rate) {
    if (!lastContext || !rate) return;
    const { origin, dest, distanceKm, weights } = lastContext;
    const now = new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
    document.getElementById("sheetDate").textContent = `Dibuat: ${now} · Zona jarak ~${distanceKm} km`;
    document.getElementById("sheetContent").innerHTML = `
      <div class="sheet-row"><span>Kota Asal</span><strong>${escapeHtml(origin.name)} (${escapeHtml(origin.zone)})</strong></div>
      <div class="sheet-row"><span>Kota Tujuan</span><strong>${escapeHtml(dest.name)} (${escapeHtml(dest.zone)})</strong></div>
      <div class="sheet-row"><span>Kurir &amp; Layanan</span><strong>${escapeHtml(rate.service)} (${escapeHtml(rate.desc)})</strong></div>
      <div class="sheet-row"><span>Berat Aktual</span><span class="mono">${weights.actualGrams.toLocaleString("id-ID")} gram</span></div>
      <div class="sheet-row"><span>Berat Volumetrik (${weights.l}&times;${weights.w}&times;${weights.h}/6000)</span><span class="mono">${weights.volGrams.toLocaleString("id-ID")} gram</span></div>
      <div class="sheet-row"><span>Berat Ditagih</span><strong>${weights.chargeableKg} kg</strong></div>
      <div class="sheet-row"><span>Tarif Satuan</span><span class="mono">${formatRupiah(rate.perKg)} / kg</span></div>
      <div class="sheet-row"><span>Estimasi Pengiriman (ETD)</span><strong>${escapeHtml(rate.etdLabel)}</strong></div>
      <div class="sheet-total"><span>Total Estimasi Ongkir</span><span>${formatRupiah(rate.totalCost)}</span></div>
    `;
    document.getElementById("estimateModal").hidden = false;
  }

  function closeEstimateModal() {
    document.getElementById("estimateModal").hidden = true;
  }

  // Events
  populateCities();

  ["actualWeight", "dimL", "dimW", "dimH", "originCity", "destCity", "courierFilter"].forEach((id) => {
    document.getElementById(id).addEventListener("input", computeRates);
    document.getElementById(id).addEventListener("change", computeRates);
  });

  document.getElementById("shippingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    computeRates();
    showToast("Tarif pengiriman multi-kurir diperbarui.");
  });

  document.getElementById("btnSwapCities").addEventListener("click", () => {
    const o = document.getElementById("originCity");
    const d = document.getElementById("destCity");
    const tmp = o.value;
    o.value = d.value;
    d.value = tmp;
    computeRates();
  });

  document.querySelectorAll(".sort-pills .pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".sort-pills .pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      sortMode = btn.dataset.sort;
      computeRates();
    });
  });

  document.getElementById("btnSaveHistory").addEventListener("click", () => {
    if (!lastContext || lastRates.length === 0) return;
    const cheapest = [...lastRates].sort((a, b) => a.totalCost - b.totalCost)[0];
    history.unshift({
      id: Date.now(),
      originId: lastContext.origin.id,
      destId: lastContext.dest.id,
      actualGrams: lastContext.weights.actualGrams,
      volGrams: lastContext.weights.volGrams,
      chargeableKg: lastContext.weights.chargeableKg,
      bestService: cheapest.service,
      bestCost: cheapest.totalCost,
      savedAt: "Baru saja"
    });
    history = history.slice(0, 10);
    saveHistory();
    renderHistory();
    showToast("Rute disimpan ke riwayat perbandingan.");
  });

  document.getElementById("rateCards").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-print-idx]");
    if (!btn) return;
    openEstimateModal(lastRates[Number(btn.dataset.printIdx)]);
  });

  document.getElementById("btnPrintSummary").addEventListener("click", () => {
    if (lastRates.length > 0) openEstimateModal(lastRates[0]);
  });

  document.getElementById("historyList").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-load-history]");
    if (!btn) return;
    const item = history.find((h) => h.id === Number(btn.dataset.loadHistory));
    if (!item) return;
    document.getElementById("originCity").value = item.originId;
    document.getElementById("destCity").value = item.destId;
    document.getElementById("actualWeight").value = item.actualGrams;
    computeRates();
    showToast("Parameter rute dimuat dari riwayat.");
  });

  document.getElementById("btnResetDemo").addEventListener("click", () => {
    history = structuredClone(SEED_HISTORY);
    saveHistory();
    renderHistory();
    showToast("Riwayat perbandingan dikembalikan ke kondisi awal.");
  });

  document.getElementById("btnCloseEstimate").addEventListener("click", closeEstimateModal);
  document.getElementById("btnCancelEstimate").addEventListener("click", closeEstimateModal);
  document.getElementById("btnTriggerPrint").addEventListener("click", () => window.print());

  computeRates();
  renderHistory();
})();
