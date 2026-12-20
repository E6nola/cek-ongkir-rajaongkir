(() => {
  const STORAGE_KEY = "cek_ongkir_demo_history_v1";

  const CITIES = [
    { id: "501", name: "Semarang", zone: "Jawa Tengah", lat: -6.97, lon: 110.42, islandFactor: 1.0 },
    { id: "445", name: "Surakarta", zone: "Jawa Tengah", lat: -7.56, lon: 110.82, islandFactor: 1.0 },
    { id: "114", name: "Jakarta Barat", zone: "DKI Jakarta", lat: -6.17, lon: 106.75, islandFactor: 1.0 },
    { id: "152", name: "Jakarta Pusat", zone: "DKI Jakarta", lat: -6.18, lon: 106.83, islandFactor: 1.0 },
    { id: "153", name: "Jakarta Selatan", zone: "DKI Jakarta", lat: -6.26, lon: 106.81, islandFactor: 1.0 },
    { id: "39", name: "Bandung", zone: "Jawa Barat", lat: -6.91, lon: 107.61, islandFactor: 1.0 },
    { id: "55", name: "Bekasi", zone: "Jawa Barat", lat: -6.24, lon: 106.99, islandFactor: 1.0 },
    { id: "419", name: "Yogyakarta", zone: "DI Yogyakarta", lat: -7.79, lon: 110.36, islandFactor: 1.0 },
    { id: "78", name: "Surabaya", zone: "Jawa Timur", lat: -7.25, lon: 112.75, islandFactor: 1.05 },
    { id: "256", name: "Malang", zone: "Jawa Timur", lat: -7.98, lon: 112.63, islandFactor: 1.05 },
    { id: "17", name: "Denpasar", zone: "Bali", lat: -8.65, lon: 115.22, islandFactor: 1.3 },
    { id: "278", name: "Medan", zone: "Sumatera Utara", lat: 3.59, lon: 98.67, islandFactor: 1.55 },
    { id: "327", name: "Palembang", zone: "Sumatera Selatan", lat: -2.99, lon: 104.76, islandFactor: 1.38 },
    { id: "254", name: "Makassar", zone: "Sulawesi Selatan", lat: -5.14, lon: 119.43, islandFactor: 1.65 },
    { id: "19", name: "Balikpapan", zone: "Kalimantan Timur", lat: -1.24, lon: 116.85, islandFactor: 1.6 }
  ];

  const PROVINCES = [...new Set(CITIES.map((c) => c.zone))];

  const COURIER_SERVICES = [
    { courier: "JNE", service: "JNE OKE", tier: "eco", desc: "Ongkos Kirim Ekonomis", basePerKg: 9500, distFactor: 10, etdBase: 3, etdSpan: 2 },
    { courier: "JNE", service: "JNE REG", tier: "reg", desc: "Layanan Reguler Nasional", basePerKg: 12000, distFactor: 13, etdBase: 2, etdSpan: 1 },
    { courier: "JNE", service: "JNE YES", tier: "exp", desc: "Yakin Esok Sampai", basePerKg: 23000, distFactor: 18, etdBase: 1, etdSpan: 0 },
    { courier: "POS", service: "POS Reguler", tier: "reg", desc: "Pos Kilat Khusus Domestik", basePerKg: 10000, distFactor: 11, etdBase: 2, etdSpan: 2 },
    { courier: "POS", service: "POS Nextday", tier: "exp", desc: "Kiriman Ekspres H+1", basePerKg: 21000, distFactor: 16, etdBase: 1, etdSpan: 0 },
    { courier: "TIKI", service: "TIKI ECO", tier: "eco", desc: "Tarif Hemat Antar Kota", basePerKg: 9000, distFactor: 10.5, etdBase: 3, etdSpan: 2 },
    { courier: "TIKI", service: "TIKI REG", tier: "reg", desc: "Reguler Terjadwal", basePerKg: 12500, distFactor: 12.5, etdBase: 2, etdSpan: 1 },
    { courier: "TIKI", service: "TIKI ONS", tier: "exp", desc: "Over Night Service", basePerKg: 24000, distFactor: 17.5, etdBase: 1, etdSpan: 0 },
    { courier: "SiCepat", service: "SiCepat HALU", tier: "eco", desc: "Harga Mulai Lima Ribu", basePerKg: 8500, distFactor: 9.5, etdBase: 3, etdSpan: 1 },
    { courier: "SiCepat", service: "SiCepat REG", tier: "reg", desc: "Layanan Reguler Cepat", basePerKg: 11500, distFactor: 12, etdBase: 2, etdSpan: 1 },
    { courier: "SiCepat", service: "SiCepat BEST", tier: "exp", desc: "Besok Sampai Tujuan", basePerKg: 21500, distFactor: 16.5, etdBase: 1, etdSpan: 0 },
    { courier: "J&T", service: "J&T EZ", tier: "reg", desc: "Reguler J&T Express", basePerKg: 11000, distFactor: 12, etdBase: 2, etdSpan: 1 },
    { courier: "J&T", service: "J&T Super", tier: "exp", desc: "Prioritas Kiriman Kilat", basePerKg: 22500, distFactor: 17, etdBase: 1, etdSpan: 0 }
  ];

  const SEED_HISTORY = [
    {
      id: 1,
      originId: "501",
      destId: "114",
      actualGrams: 1200,
      volGrams: 1500,
      dimL: 30,
      dimW: 20,
      dimH: 15,
      chargeableKg: 2,
      bestService: "SiCepat HALU",
      bestCost: 25000,
      savedAt: "Hari ini, 09:30"
    },
    {
      id: 2,
      originId: "39",
      destId: "78",
      actualGrams: 2400,
      volGrams: 1000,
      dimL: 20,
      dimW: 15,
      dimH: 20,
      chargeableKg: 3,
      bestService: "SiCepat HALU",
      bestCost: 43500,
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
  let activeCourier = "all";
  let lastRates = [];
  let lastContext = null;
  let selectedServiceKey = null;
  let lastFocusedBeforeModal = null;

  const dom = {
    originProvince: document.getElementById("originProvince"),
    originCity: document.getElementById("originCity"),
    destProvince: document.getElementById("destProvince"),
    destCity: document.getElementById("destCity"),
    actualWeight: document.getElementById("actualWeight"),
    dimL: document.getElementById("dimL"),
    dimW: document.getElementById("dimW"),
    dimH: document.getElementById("dimH"),
    courierFilter: document.getElementById("courierFilter"),
    courierDiscs: document.getElementById("courierDiscs"),
    form: document.getElementById("shippingForm"),
    formErrorSummary: document.getElementById("formErrorSummary"),
    formErrorList: document.getElementById("formErrorList"),
    errActualWeight: document.getElementById("errActualWeight"),
    errDims: document.getElementById("errDims"),
    wsActual: document.getElementById("wsActual"),
    wsVol: document.getElementById("wsVol"),
    wsChargeable: document.getElementById("wsChargeable"),
    routeOriginLabel: document.getElementById("routeOriginLabel"),
    routeDestLabel: document.getElementById("routeDestLabel"),
    routeMeta: document.getElementById("routeMeta"),
    heroBestPrice: document.getElementById("heroBestPrice"),
    heroBestCaption: document.getElementById("heroBestCaption"),
    heroVerticalTag: document.getElementById("heroVerticalTag"),
    metricFastestPrice: document.getElementById("metricFastestPrice"),
    metricFastestSub: document.getElementById("metricFastestSub"),
    metricSpread: document.getElementById("metricSpread"),
    metricCountSub: document.getElementById("metricCountSub"),
    metricChargeable: document.getElementById("metricChargeable"),
    metricWeightBasis: document.getElementById("metricWeightBasis"),
    compositionMeta: document.getElementById("compositionMeta"),
    proportionalTape: document.getElementById("proportionalTape"),
    compositionLegend: document.getElementById("compositionLegend"),
    ledgerStatus: document.getElementById("ledgerStatus"),
    rateCards: document.getElementById("rateCards"),
    historyCount: document.getElementById("historyCount"),
    historyList: document.getElementById("historyList"),
    tbServiceName: document.getElementById("tbServiceName"),
    tbCourierBadge: document.getElementById("tbCourierBadge"),
    tbRoute: document.getElementById("tbRoute"),
    tbChargeable: document.getElementById("tbChargeable"),
    tbRateEtd: document.getElementById("tbRateEtd"),
    tbTotal: document.getElementById("tbTotal"),
    estimateModal: document.getElementById("estimateModal"),
    sheetDate: document.getElementById("sheetDate"),
    sheetContent: document.getElementById("sheetContent"),
    toast: document.getElementById("toast"),
    toastText: document.getElementById("toastText")
  };

  function saveHistory() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }

  function formatRupiah(n) {
    return "Rp " + Math.round(n).toLocaleString("id-ID");
  }

  function formatCompactRupiah(n) {
    if (n >= 1000000) {
      return "Rp " + (n / 1000000).toFixed(1).replace(".", ",") + "Jt";
    }
    return "Rp " + Math.round(n / 1000).toLocaleString("id-ID") + "K";
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    dom.toastText.textContent = msg;
    dom.toast.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      dom.toast.hidden = true;
    }, 2600);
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

  function populateProvinces() {
    const opts = [
      `<option value="all">Semua Provinsi</option>`,
      ...PROVINCES.map((p) => `<option value="${escapeHtml(p)}">${escapeHtml(p)}</option>`)
    ].join("");
    dom.originProvince.innerHTML = opts;
    dom.destProvince.innerHTML = opts;
    dom.originProvince.value = "all";
    dom.destProvince.value = "all";
  }

  function populateCitySelect(selectEl, provinceVal, preferredCityId) {
    const filtered = provinceVal === "all" ? CITIES : CITIES.filter((c) => c.zone === provinceVal);
    selectEl.innerHTML = filtered
      .map((c) => {
        const label = provinceVal === "all" ? `${c.name} (${c.zone})` : c.name;
        return `<option value="${c.id}">${escapeHtml(label)}</option>`;
      })
      .join("");

    if (preferredCityId && filtered.some((c) => c.id === preferredCityId)) {
      selectEl.value = preferredCityId;
    } else if (filtered.length > 0) {
      selectEl.value = filtered[0].id;
    }
  }

  function syncWeightPresetDiscs(grams) {
    document.querySelectorAll(".weight-disc").forEach((btn) => {
      const active = Number(btn.dataset.weight) === grams;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function syncCourierControls(courier) {
    activeCourier = courier;
    dom.courierFilter.value = courier;
    dom.courierDiscs.querySelectorAll(".courier-disc").forEach((btn) => {
      const isActive = btn.dataset.courier === courier;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  function validateForm(focusSummaryOnError = false) {
    const errors = [];
    const rawWeight = dom.actualWeight.value.trim();
    const actualGrams = Number(rawWeight);
    const l = Number(dom.dimL.value || 0);
    const w = Number(dom.dimW.value || 0);
    const h = Number(dom.dimH.value || 0);

    let weightErr = "";
    if (rawWeight === "" || Number.isNaN(actualGrams) || actualGrams < 100) {
      weightErr = "Berat aktual minimal 100 gram.";
    } else if (actualGrams > 500000) {
      weightErr = "Berat aktual maksimal 500.000 gram (500 kg).";
    }

    let dimErr = "";
    if (Number.isNaN(l) || Number.isNaN(w) || Number.isNaN(h) || l < 0 || w < 0 || h < 0) {
      dimErr = "Dimensi panjang, lebar, dan tinggi tidak boleh negatif.";
    } else if (l > 300 || w > 300 || h > 300) {
      dimErr = "Dimensi paket maksimal 300 cm per sisi.";
    }

    dom.actualWeight.setAttribute("aria-invalid", weightErr ? "true" : "false");
    dom.errActualWeight.textContent = weightErr;
    dom.errActualWeight.hidden = !weightErr;
    if (weightErr) errors.push(weightErr);

    [dom.dimL, dom.dimW, dom.dimH].forEach((input) => {
      input.setAttribute("aria-invalid", dimErr ? "true" : "false");
    });
    dom.errDims.textContent = dimErr;
    dom.errDims.hidden = !dimErr;
    if (dimErr) errors.push(dimErr);

    if (errors.length > 0) {
      dom.formErrorList.innerHTML = errors.map((err) => `<li>${escapeHtml(err)}</li>`).join("");
      dom.formErrorSummary.hidden = false;
      if (focusSummaryOnError) {
        dom.formErrorSummary.focus();
      }
      return false;
    }

    dom.formErrorSummary.hidden = true;
    dom.formErrorList.innerHTML = "";
    return true;
  }

  function getWeightMetrics() {
    const actualGrams = Math.min(500000, Math.max(100, Number(dom.actualWeight.value) || 100));
    const l = Math.min(300, Math.max(0, Number(dom.dimL.value) || 0));
    const w = Math.min(300, Math.max(0, Number(dom.dimW.value) || 0));
    const h = Math.min(300, Math.max(0, Number(dom.dimH.value) || 0));
    const volGrams = l > 0 && w > 0 && h > 0 ? Math.round(((l * w * h) / 6000) * 1000) : 0;
    const effectiveGrams = Math.max(actualGrams, volGrams);
    const chargeableKg = Math.max(1, Math.ceil(effectiveGrams / 1000));
    const basis = volGrams > actualGrams ? "Volumetrik" : "Aktual";

    dom.wsActual.textContent = `${actualGrams.toLocaleString("id-ID")} g`;
    dom.wsVol.textContent = `${volGrams.toLocaleString("id-ID")} g`;
    dom.wsChargeable.textContent = `${chargeableKg} kg`;
    syncWeightPresetDiscs(actualGrams);

    return { actualGrams, volGrams, effectiveGrams, chargeableKg, basis, l, w, h };
  }

  function renderCompositionBand(rates) {
    const total = rates.length;
    if (total === 0) {
      dom.compositionMeta.textContent = "0 layanan aktif";
      dom.proportionalTape.innerHTML = "";
      dom.proportionalTape.setAttribute("aria-label", "Tidak ada layanan untuk komposisi kelas");
      dom.compositionLegend.innerHTML = "";
      return;
    }

    const counts = {
      eco: rates.filter((r) => r.tier === "eco").length,
      reg: rates.filter((r) => r.tier === "reg").length,
      exp: rates.filter((r) => r.tier === "exp").length
    };

    // Largest-remainder rounding so segment percentages always sum to 100%
    const rawPct = [
      { key: "eco", exact: (counts.eco / total) * 100 },
      { key: "reg", exact: (counts.reg / total) * 100 },
      { key: "exp", exact: (counts.exp / total) * 100 }
    ];
    const pct = {};
    let floorSum = 0;
    rawPct.forEach((item) => {
      pct[item.key] = Math.floor(item.exact);
      floorSum += pct[item.key];
    });
    rawPct
      .sort((a, b) => (b.exact - Math.floor(b.exact)) - (a.exact - Math.floor(a.exact)))
      .slice(0, 100 - floorSum)
      .forEach((item) => {
        pct[item.key] += 1;
      });

    const segments = [
      { key: "eco", label: "Ekonomis", shortLabel: "Eko", count: counts.eco, pct: pct.eco, cls: "tape-seg--eco", swatch: "legend-swatch--eco" },
      { key: "reg", label: "Reguler", shortLabel: "Reg", count: counts.reg, pct: pct.reg, cls: "tape-seg--reg", swatch: "legend-swatch--reg" },
      { key: "exp", label: "Ekspres", shortLabel: "Eks", count: counts.exp, pct: pct.exp, cls: "tape-seg--exp", swatch: "legend-swatch--exp" }
    ];

    dom.compositionMeta.textContent = `${total} layanan aktif`;
    dom.proportionalTape.setAttribute(
      "aria-label",
      `Komposisi ${total} layanan: Ekonomis ${counts.eco} (${pct.eco}%), Reguler ${counts.reg} (${pct.reg}%), Ekspres ${counts.exp} (${pct.exp}%)`
    );

    dom.proportionalTape.innerHTML = segments
      .filter((s) => s.count > 0)
      .map((s) => `
          <div class="tape-seg ${s.cls}" style="flex-grow:${s.count};flex-basis:0;" title="${s.label}: ${s.count} layanan (${s.pct}%)">
            <span class="tape-full">${s.pct >= 18 ? s.label : s.shortLabel}</span>
            <span class="tape-short">${s.shortLabel}</span>
            <span>${s.pct}%</span>
          </div>
        `)
      .join("");

    dom.compositionLegend.innerHTML = segments
      .map(
        (s) => `
          <li class="legend-item">
            <span class="legend-swatch ${s.swatch}" aria-hidden="true"></span>
            <span>${s.label}: <strong>${s.count}</strong> (${s.pct}%)</span>
          </li>
        `
      )
      .join("");
  }

  function renderTriBandSummary() {
    if (!lastContext || lastRates.length === 0) {
      dom.tbServiceName.textContent = "Tidak ada layanan";
      dom.tbCourierBadge.textContent = "KOSONG";
      dom.tbRoute.textContent = "-";
      dom.tbChargeable.textContent = "-";
      dom.tbRateEtd.textContent = "-";
      dom.tbTotal.textContent = "Rp 0";
      return;
    }

    const selected =
      lastRates.find((r) => r.service === selectedServiceKey) || lastRates[0];
    selectedServiceKey = selected.service;

    const { origin, dest, distanceKm, weights } = lastContext;
    dom.tbServiceName.textContent = selected.service;
    dom.tbCourierBadge.textContent = selected.courier.toUpperCase();
    dom.tbRoute.textContent = `${origin.name} ke ${dest.name} · ~${distanceKm.toLocaleString("id-ID")} km`;
    dom.tbChargeable.textContent = `${weights.chargeableKg} kg (${weights.basis} ${weights.effectiveGrams.toLocaleString("id-ID")} g)`;
    dom.tbRateEtd.textContent = `${formatRupiah(selected.perKg)}/kg · ${selected.etdLabel}`;
    dom.tbTotal.textContent = formatRupiah(selected.totalCost);
  }

  function renderRates() {
    if (lastRates.length === 0) {
      dom.rateCards.innerHTML = `
        <li class="empty-state">
          <div class="empty-ring" aria-hidden="true"></div>
          <p>Tidak ditemukan layanan kurir untuk filter saat ini. Kembalikan filter ke semua kurir untuk melihat seluruh tarif.</p>
          <button type="button" class="sn-btn sn-btn--ink" id="btnEmptyResetFilter">Tampilkan Semua Kurir</button>
        </li>
      `;
      const resetBtn = document.getElementById("btnEmptyResetFilter");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          syncCourierControls("all");
          computeRates();
        });
      }
      renderTriBandSummary();
      return;
    }

    if (!lastRates.some((r) => r.service === selectedServiceKey)) {
      selectedServiceKey = lastRates[0].service;
    }

    const cheapestService = [...lastRates].sort((a, b) => a.totalCost - b.totalCost || a.etdMin - b.etdMin)[0].service;
    const fastestService = [...lastRates].sort((a, b) => a.etdMin - b.etdMin || a.totalCost - b.totalCost)[0].service;

    dom.rateCards.innerHTML = lastRates
      .map((rate, idx) => {
        const isSelected = rate.service === selectedServiceKey;
        const isCheapest = rate.service === cheapestService;
        const isFastest = rate.service === fastestService;
        const rowNo = String(idx + 1).padStart(2, "0");

        return `
          <li class="rate-row ${isSelected ? "is-selected" : ""}" data-service="${escapeHtml(rate.service)}">
            <span class="rate-index">${rowNo}</span>

            <div class="rate-service-col">
              <div class="rate-service-head">
                <span class="rate-status-dot ${isSelected || isCheapest ? "rate-status-dot--solar" : ""}" aria-hidden="true"></span>
                <h3 class="rate-service-name">${escapeHtml(rate.service)}</h3>
                ${isCheapest ? `<span class="rate-tag rate-tag--hemat">Hemat</span>` : ""}
                ${isFastest ? `<span class="rate-tag rate-tag--tercepat">Tercepat</span>` : ""}
              </div>
              <span class="rate-service-desc">${escapeHtml(rate.courier)} · ${escapeHtml(rate.desc)}</span>
            </div>

            <div class="rate-etd-col">
              <span class="rate-etd-val">${escapeHtml(rate.etdLabel)}</span>
              <span class="rate-perkg">${formatRupiah(rate.perKg)}/kg</span>
            </div>

            <div class="rate-price-col">
              <span class="rate-total">${formatRupiah(rate.totalCost)}</span>
            </div>

            <div class="rate-actions-col">
              <button type="button" class="rate-select-btn" data-select-idx="${idx}" aria-pressed="${isSelected ? "true" : "false"}">
                ${isSelected ? "Dipilih" : "Pilih"}
              </button>
              <button type="button" class="rate-print-btn" data-print-idx="${idx}" aria-label="Cetak estimasi ${escapeHtml(rate.service)}" title="Cetak estimasi ${escapeHtml(rate.service)}">
                <svg class="sn-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="square" aria-hidden="true">
                  <path d="M6 9V3h12v6"/>
                  <path d="M6 18H4a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2"/>
                  <rect x="6" y="14" width="12" height="7"/>
                </svg>
              </button>
            </div>
          </li>
        `;
      })
      .join("");

    renderTriBandSummary();
  }

  function computeRates(options = {}) {
    const { animate = false, focusErrors = false } = options;
    if (!validateForm(focusErrors)) return false;

    const origin = CITIES.find((c) => c.id === dom.originCity.value) || CITIES[0];
    const dest = CITIES.find((c) => c.id === dom.destCity.value) || CITIES[2];
    const weights = getWeightMetrics();
    const distanceKm = calcDistanceKm(origin, dest);
    const zoneMult = Math.max(origin.islandFactor, dest.islandFactor);

    const rawRates = COURIER_SERVICES.filter(
      (s) => activeCourier === "all" || s.courier === activeCourier
    ).map((s) => {
      const perKg = Math.round(((s.basePerKg + distanceKm * s.distFactor) * zoneMult) / 500) * 500;
      const totalCost = perKg * weights.chargeableKg;
      const extraDays = distanceKm > 900 ? 2 : distanceKm > 450 ? 1 : 0;
      const etdMin = s.etdBase + (s.etdSpan === 0 ? 0 : extraDays);
      const etdMax = etdMin + s.etdSpan;
      const etdLabel = etdMin === etdMax ? `${etdMin} hari` : `${etdMin}-${etdMax} hari`;
      const etdShort = etdMin === etdMax ? `${etdMin}H` : `${etdMin}-${etdMax}H`;
      return {
        ...s,
        perKg,
        totalCost,
        etdMin,
        etdLabel,
        etdShort
      };
    });

    rawRates.sort((a, b) => {
      if (sortMode === "fastest") return a.etdMin - b.etdMin || a.totalCost - b.totalCost;
      return a.totalCost - b.totalCost || a.etdMin - b.etdMin;
    });

    lastRates = rawRates;
    lastContext = { origin, dest, distanceKm, weights };

    // Update Broadsheet Masthead
    dom.routeOriginLabel.textContent = origin.name;
    dom.routeDestLabel.textContent = dest.name;
    dom.routeMeta.textContent = `${origin.zone} ke ${dest.zone} · Jarak zona ~${distanceKm.toLocaleString("id-ID")} km · Berat tagih ${weights.chargeableKg} kg`;

    if (rawRates.length > 0) {
      const lead = rawRates[0];
      const cheapest = [...rawRates].sort((a, b) => a.totalCost - b.totalCost)[0];
      const highest = [...rawRates].sort((a, b) => b.totalCost - a.totalCost)[0];
      const fastest = [...rawRates].sort((a, b) => a.etdMin - b.etdMin || a.totalCost - b.totalCost)[0];

      dom.heroBestPrice.textContent = formatRupiah(lead.totalCost);
      dom.heroBestCaption.textContent = `${lead.service.toUpperCase()} · ${lead.desc.toUpperCase()}`;
      dom.heroVerticalTag.textContent = `${lead.courier.toUpperCase()} · ${lead.etdShort}`;

      dom.metricFastestPrice.textContent = formatRupiah(fastest.totalCost);
      dom.metricFastestSub.textContent = `${fastest.etdLabel} · ${fastest.service}`;
      dom.metricSpread.textContent =
        cheapest.totalCost === highest.totalCost
          ? formatCompactRupiah(cheapest.totalCost)
          : cheapest.totalCost < 1000000 && highest.totalCost < 1000000
            ? `Rp ${Math.round(cheapest.totalCost / 1000)}-${Math.round(highest.totalCost / 1000)}K`
            : `${formatCompactRupiah(cheapest.totalCost)}-${formatCompactRupiah(highest.totalCost).replace("Rp ", "")}`;
      dom.metricCountSub.textContent = `${rawRates.length} layanan tersedia`;
      dom.metricChargeable.textContent = `${weights.chargeableKg} kg`;
      dom.metricWeightBasis.textContent = `${weights.basis} ${weights.effectiveGrams.toLocaleString("id-ID")} g`;
    }

    renderCompositionBand(rawRates);

    const sortText = sortMode === "fastest" ? "tercepat" : "termurah";
    if (animate) {
      dom.rateCards.classList.add("is-updating");
      dom.ledgerStatus.textContent = "Menghitung ulang tarif...";
      clearTimeout(computeRates._t);
      computeRates._t = setTimeout(() => {
        renderRates();
        dom.rateCards.classList.remove("is-updating");
        dom.ledgerStatus.textContent = `${rawRates.length} layanan diurutkan ${sortText}`;
      }, 150);
    } else {
      renderRates();
      dom.ledgerStatus.textContent = `${rawRates.length} layanan diurutkan ${sortText}`;
    }

    return true;
  }

  function renderHistory() {
    dom.historyCount.textContent = `${history.length} rute tersimpan`;
    if (history.length === 0) {
      dom.historyList.innerHTML = `
        <li class="empty-state">
          <div class="empty-ring" aria-hidden="true"></div>
          <p>Belum ada riwayat rute yang tersimpan. Simpan konfigurasi pengiriman aktif agar mudah dimuat ulang.</p>
          <button type="button" class="sn-btn sn-btn--ink" id="btnEmptySaveHistory">Simpan Rute Aktif</button>
        </li>
      `;
      const btn = document.getElementById("btnEmptySaveHistory");
      if (btn) btn.addEventListener("click", saveCurrentRouteToHistory);
      return;
    }

    dom.historyList.innerHTML = history
      .map((h) => {
        const orig = CITIES.find((c) => c.id === h.originId);
        const dest = CITIES.find((c) => c.id === h.destId);
        const origName = orig ? orig.name : h.originId;
        const destName = dest ? dest.name : h.destId;
        return `
          <li class="history-row">
            <div class="history-info">
              <div class="history-route">${escapeHtml(origName)} ke ${escapeHtml(destName)}</div>
              <div class="history-meta">${h.chargeableKg} kg · Terbaik: <strong>${escapeHtml(h.bestService)}</strong> (${formatRupiah(h.bestCost)}) · ${escapeHtml(h.savedAt)}</div>
            </div>
            <div class="history-actions">
              <button type="button" class="sn-btn" data-load-history="${h.id}" aria-label="Muat ulang rute ${escapeHtml(origName)} ke ${escapeHtml(destName)}">Muat Ulang</button>
              <button type="button" class="sn-btn sn-btn--danger" data-delete-history="${h.id}" aria-label="Hapus riwayat ${escapeHtml(origName)} ke ${escapeHtml(destName)}">Hapus</button>
            </div>
          </li>
        `;
      })
      .join("");
  }

  function saveCurrentRouteToHistory() {
    if (!lastContext || lastRates.length === 0) return;
    const cheapest = [...lastRates].sort((a, b) => a.totalCost - b.totalCost)[0];
    const nowTime = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
    history.unshift({
      id: Date.now(),
      originId: lastContext.origin.id,
      destId: lastContext.dest.id,
      actualGrams: lastContext.weights.actualGrams,
      volGrams: lastContext.weights.volGrams,
      dimL: lastContext.weights.l,
      dimW: lastContext.weights.w,
      dimH: lastContext.weights.h,
      chargeableKg: lastContext.weights.chargeableKg,
      bestService: cheapest.service,
      bestCost: cheapest.totalCost,
      savedAt: `Hari ini, ${nowTime}`
    });
    history = history.slice(0, 10);
    saveHistory();
    renderHistory();
    showToast("Rute disimpan ke riwayat perbandingan.");
  }

  function openEstimateModal(rate) {
    if (!lastContext || !rate) return;
    lastFocusedBeforeModal = document.activeElement;
    const { origin, dest, distanceKm, weights } = lastContext;
    const now = new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
    dom.sheetDate.textContent = `${now} · Zona ~${distanceKm} km`;
    dom.sheetContent.innerHTML = `
      <div class="sheet-row"><span>Kota Asal</span><strong>${escapeHtml(origin.name)} (${escapeHtml(origin.zone)})</strong></div>
      <div class="sheet-row"><span>Kota Tujuan</span><strong>${escapeHtml(dest.name)} (${escapeHtml(dest.zone)})</strong></div>
      <div class="sheet-row"><span>Kurir &amp; Layanan</span><strong>${escapeHtml(rate.service)} (${escapeHtml(rate.desc)})</strong></div>
      <div class="sheet-row"><span>Berat Aktual</span><span class="sn-tabular">${weights.actualGrams.toLocaleString("id-ID")} gram</span></div>
      <div class="sheet-row"><span>Volumetrik (${weights.l}&times;${weights.w}&times;${weights.h}/6000)</span><span class="sn-tabular">${weights.volGrams.toLocaleString("id-ID")} gram</span></div>
      <div class="sheet-row"><span>Berat Ditagih</span><strong>${weights.chargeableKg} kg (${weights.basis})</strong></div>
      <div class="sheet-row"><span>Tarif Satuan</span><span class="sn-tabular">${formatRupiah(rate.perKg)} / kg</span></div>
      <div class="sheet-row"><span>Estimasi Pengiriman</span><strong>${escapeHtml(rate.etdLabel)}</strong></div>
      <div class="sheet-total">
        <span class="sheet-total-label">Total Estimasi</span>
        <span class="sheet-total-val">${formatRupiah(rate.totalCost)}</span>
      </div>
    `;
    dom.estimateModal.hidden = false;
    document.getElementById("btnCloseEstimate").focus();
  }

  function closeEstimateModal() {
    dom.estimateModal.hidden = true;
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
      lastFocusedBeforeModal.focus();
    }
  }

  // Initialization
  populateProvinces();
  populateCitySelect(dom.originCity, "all", "501");
  populateCitySelect(dom.destCity, "all", "114");

  dom.originProvince.addEventListener("change", () => {
    populateCitySelect(dom.originCity, dom.originProvince.value, dom.originCity.value);
    computeRates();
  });

  dom.destProvince.addEventListener("change", () => {
    populateCitySelect(dom.destCity, dom.destProvince.value, dom.destCity.value);
    computeRates();
  });

  [dom.actualWeight, dom.dimL, dom.dimW, dom.dimH, dom.originCity, dom.destCity].forEach((el) => {
    el.addEventListener("input", () => computeRates());
    el.addEventListener("change", () => computeRates());
  });

  dom.courierFilter.addEventListener("change", () => {
    syncCourierControls(dom.courierFilter.value);
    computeRates();
  });

  dom.courierDiscs.addEventListener("click", (e) => {
    const btn = e.target.closest(".courier-disc");
    if (!btn) return;
    syncCourierControls(btn.dataset.courier);
    computeRates();
  });

  document.querySelectorAll(".weight-disc").forEach((btn) => {
    btn.addEventListener("click", () => {
      dom.actualWeight.value = btn.dataset.weight;
      computeRates();
    });
  });

  dom.form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (computeRates({ animate: true, focusErrors: true })) {
      showToast("Tarif multi-kurir berhasil diperbarui.");
    }
  });

  document.getElementById("btnSwapCities").addEventListener("click", () => {
    const prevOrigProv = dom.originProvince.value;
    const prevDestProv = dom.destProvince.value;
    const prevOrigCity = dom.originCity.value;
    const prevDestCity = dom.destCity.value;

    dom.originProvince.value = prevDestProv;
    dom.destProvince.value = prevOrigProv;
    populateCitySelect(dom.originCity, prevDestProv, prevDestCity);
    populateCitySelect(dom.destCity, prevOrigProv, prevOrigCity);
    computeRates({ animate: true });
    showToast("Kota asal dan tujuan ditukar.");
  });

  document.querySelectorAll(".sort-tabs .sort-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".sort-tabs .sort-tab").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      sortMode = btn.dataset.sort;
      selectedServiceKey = null;
      computeRates();
    });
  });

  document.getElementById("btnSaveHistory").addEventListener("click", saveCurrentRouteToHistory);

  dom.rateCards.addEventListener("click", (e) => {
    const printBtn = e.target.closest("[data-print-idx]");
    if (printBtn) {
      openEstimateModal(lastRates[Number(printBtn.dataset.printIdx)]);
      return;
    }
    const selectBtn = e.target.closest("[data-select-idx]");
    if (selectBtn) {
      const rate = lastRates[Number(selectBtn.dataset.selectIdx)];
      if (rate) {
        selectedServiceKey = rate.service;
        renderRates();
      }
      return;
    }
    const row = e.target.closest(".rate-row[data-service]");
    if (row) {
      selectedServiceKey = row.dataset.service;
      renderRates();
    }
  });

  document.getElementById("btnPrintSummary").addEventListener("click", () => {
    const selected = lastRates.find((r) => r.service === selectedServiceKey) || lastRates[0];
    if (selected) openEstimateModal(selected);
  });

  dom.historyList.addEventListener("click", (e) => {
    const loadBtn = e.target.closest("[data-load-history]");
    if (loadBtn) {
      const item = history.find((h) => h.id === Number(loadBtn.dataset.loadHistory));
      if (!item) return;
      dom.originProvince.value = "all";
      dom.destProvince.value = "all";
      populateCitySelect(dom.originCity, "all", item.originId);
      populateCitySelect(dom.destCity, "all", item.destId);
      dom.actualWeight.value = item.actualGrams;
      if (typeof item.dimL === "number") dom.dimL.value = item.dimL;
      if (typeof item.dimW === "number") dom.dimW.value = item.dimW;
      if (typeof item.dimH === "number") dom.dimH.value = item.dimH;
      selectedServiceKey = item.bestService;
      computeRates({ animate: true });
      showToast("Parameter rute dimuat dari riwayat.");
      return;
    }

    const delBtn = e.target.closest("[data-delete-history]");
    if (delBtn) {
      const targetId = Number(delBtn.dataset.deleteHistory);
      history = history.filter((h) => h.id !== targetId);
      saveHistory();
      renderHistory();
      showToast("Riwayat rute dihapus.");
    }
  });

  document.getElementById("btnResetDemo").addEventListener("click", () => {
    history = structuredClone(SEED_HISTORY);
    saveHistory();
    renderHistory();
    showToast("Riwayat dikembalikan ke data awal.");
  });

  document.getElementById("btnCloseEstimate").addEventListener("click", closeEstimateModal);
  document.getElementById("btnCancelEstimate").addEventListener("click", closeEstimateModal);
  document.getElementById("btnTriggerPrint").addEventListener("click", () => window.print());

  dom.estimateModal.addEventListener("click", (e) => {
    if (e.target === dom.estimateModal) closeEstimateModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !dom.estimateModal.hidden) {
      closeEstimateModal();
    }
  });

  computeRates();
  renderHistory();
})();
