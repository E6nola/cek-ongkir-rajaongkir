<?php
$origin = $_POST['origin'] ?? '501';
$destination = $_POST['destination'] ?? '114';
$weight = $_POST['weight'] ?? '1000';
$courier = $_POST['courier'] ?? 'jne';

$cities = [
    '501' => 'Semarang (Jawa Tengah)',
    '445' => 'Surakarta (Jawa Tengah)',
    '114' => 'Jakarta Barat (DKI Jakarta)',
    '152' => 'Jakarta Pusat (DKI Jakarta)',
    '153' => 'Jakarta Selatan (DKI Jakarta)',
    '39'  => 'Bandung (Jawa Barat)',
    '55'  => 'Bekasi (Jawa Barat)',
    '419' => 'Yogyakarta (DI Yogyakarta)',
    '78'  => 'Surabaya (Jawa Timur)',
    '256' => 'Malang (Jawa Timur)',
    '17'  => 'Denpasar (Bali)',
    '278' => 'Medan (Sumatera Utara)',
    '327' => 'Palembang (Sumatera Selatan)',
    '254' => 'Makassar (Sulawesi Selatan)',
    '19'  => 'Balikpapan (Kalimantan Timur)',
];

$couriers = [
    'jne'     => 'JNE',
    'tiki'    => 'TIKI',
    'pos'     => 'POS Indonesia',
    'sicepat' => 'SiCepat',
    'jnt'     => 'J&T Express',
];
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cek Ongkir RajaOngkir | PHP Komerce API Client</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        :root {
            --sn-solar: #1D1D1F;
            --sn-solar-ring: #1D1D1F;
            --sn-white: #FFFFFF;
            --sn-ink: #0A0A0A;
            --sn-stone: #DFE1DD;
            --sn-stone-soft: #ECEEE9;
            --sn-hairline: #C6C8C2;
            --sn-muted: #636560;
            --sn-dark-border: #262626;
            --sn-dark-muted: #9A9C96;
            --sn-destructive-light: #C81E1E;
            --font-display: "Newsreader", "Didot", Georgia, serif;
            --font-ui: "Plus Jakarta Sans", "Futura", system-ui, -apple-system, sans-serif;
            --ease-editorial: cubic-bezier(0.22, 1, 0.36, 1);
        }

        *, *::before, *::after {
            box-sizing: border-box;
        }

        html {
            scroll-padding-top: 80px;
        }

        body {
            margin: 0;
            background-color: var(--sn-white);
            color: var(--sn-ink);
            font-family: var(--font-ui);
            font-size: 16px;
            line-height: 1.55;
            overflow-x: clip;
        }

        ::selection {
            background-color: var(--sn-solar);
            color: var(--sn-ink);
        }

        :focus-visible {
            outline: 2px solid var(--sn-ink);
            outline-offset: 2px;
        }

        button, select, label, a[href] {
            cursor: pointer;
        }

        .topbar {
            border-bottom: 1px solid var(--sn-hairline);
            background-color: var(--sn-white);
        }

        .topbar-inner {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 32px;
            min-height: 64px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
        }

        .wordmark {
            font-family: var(--font-display);
            font-size: 1.5rem;
            font-weight: 500;
            letter-spacing: -0.02em;
            color: var(--sn-ink);
            text-decoration: none;
        }

        .wordmark-o {
            display: inline-block;
            width: 0.72em;
            height: 0.72em;
            border-radius: 9999px;
            background-color: var(--sn-solar);
            margin: 0 0.04em;
            transform: translateY(-0.04em);
        }

        .topbar-mode {
            font-size: 0.75rem;
            font-weight: 600;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: var(--sn-muted);
        }

        .shell {
            max-width: 1200px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: minmax(0, 1.618fr) minmax(0, 1fr);
            align-items: start;
        }

        .results-pane {
            padding: 48px 48px 64px 32px;
            min-width: 0;
        }

        .results-pane h1 {
            margin: 0 0 8px;
            font-family: var(--font-display);
            font-size: clamp(1.75rem, 2.8vw, 2.5rem);
            font-weight: 500;
            letter-spacing: -0.02em;
            line-height: 1.1;
        }

        .lead {
            margin: 0 0 32px;
            color: var(--sn-muted);
            max-width: 60ch;
        }

        .form-pane {
            border-left: 1px solid var(--sn-hairline);
            display: flex;
            flex-direction: column;
            min-width: 0;
        }

        .form-band {
            padding: 48px 32px 32px;
        }

        .form-band h2 {
            margin: 0 0 24px;
            font-family: var(--font-display);
            font-size: 1.5rem;
            font-weight: 500;
        }

        .field {
            display: flex;
            flex-direction: column;
            gap: 4px;
            margin-bottom: 24px;
        }

        .field label {
            font-size: 0.6875rem;
            font-weight: 600;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: var(--sn-muted);
        }

        .field input,
        .field select {
            width: 100%;
            min-height: 44px;
            padding: 8px 0;
            border: 0;
            border-bottom: 1px solid var(--sn-hairline);
            border-radius: 0;
            background: transparent;
            color: var(--sn-ink);
            font-family: var(--font-ui);
            font-size: 1rem;
            font-weight: 500;
            font-variant-numeric: tabular-nums;
        }

        .field input:focus,
        .field select:focus {
            outline: none;
            border-bottom-color: var(--sn-ink);
        }

        .triband-meta {
            background-color: var(--sn-ink);
            color: var(--sn-white);
            border-radius: 24px 24px 0 0;
            padding: 24px 32px;
        }

        .triband-meta-row {
            display: flex;
            justify-content: space-between;
            gap: 16px;
            padding: 8px 0;
            border-bottom: 1px solid var(--sn-dark-border);
            font-size: 0.875rem;
        }

        .triband-meta-row:last-child {
            border-bottom: 0;
        }

        .triband-meta-key {
            font-size: 0.6875rem;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: var(--sn-dark-muted);
        }

        .triband-meta-val {
            font-variant-numeric: tabular-nums;
            text-align: right;
        }

        .cta-btn {
            width: 100%;
            min-height: 72px;
            border: 0;
            border-radius: 0;
            background-color: var(--sn-solar);
            color: var(--sn-ink);
            font-family: var(--font-ui);
            font-size: 0.875rem;
            font-weight: 600;
            letter-spacing: 0.16em;
            text-transform: uppercase;
            transition: background-color 140ms var(--ease-editorial),
                        transform 100ms var(--ease-editorial);
        }

        .cta-btn:hover {
            background-color: var(--sn-solar-ring);
        }

        .cta-btn:active {
            transform: scale(0.99);
        }

        .status-banner {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 16px;
            margin-bottom: 24px;
            border: 1px solid var(--sn-hairline);
            background-color: var(--sn-stone-soft);
            color: var(--sn-ink);
            font-size: 0.9375rem;
        }

        .status-dot {
            width: 8px;
            height: 8px;
            border-radius: 9999px;
            background-color: var(--sn-solar);
            flex-shrink: 0;
        }

        .status-error {
            padding: 16px;
            margin-bottom: 24px;
            border: 1px solid var(--sn-destructive-light);
            background-color: var(--sn-white);
            color: var(--sn-destructive-light);
            font-size: 0.9375rem;
        }

        .rate-ledger {
            border-top: 1px solid var(--sn-hairline);
        }

        .rate-item {
            display: grid;
            grid-template-columns: 40px minmax(0, 1fr) auto;
            gap: 16px;
            align-items: center;
            padding: 24px 8px;
            border-bottom: 1px solid var(--sn-hairline);
        }

        .rate-item:hover {
            background-color: var(--sn-stone-soft);
        }

        .rate-num {
            font-family: var(--font-display);
            font-size: 1.25rem;
            color: var(--sn-muted);
            font-variant-numeric: tabular-nums;
        }

        .rate-title {
            margin: 0 0 4px;
            font-size: 1rem;
            font-weight: 600;
        }

        .rate-desc {
            margin: 0;
            font-size: 0.875rem;
            color: var(--sn-muted);
        }

        .rate-cost {
            text-align: right;
        }

        .rate-price {
            display: block;
            font-family: var(--font-display);
            font-size: 1.5rem;
            font-weight: 500;
            font-variant-numeric: tabular-nums;
        }

        .rate-etd {
            display: block;
            font-size: 0.75rem;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            color: var(--sn-muted);
            font-variant-numeric: tabular-nums;
        }

        .empty-prompt {
            padding: 40px 24px;
            border-top: 1px solid var(--sn-hairline);
            border-bottom: 1px solid var(--sn-hairline);
            background-color: var(--sn-stone-soft);
        }

        .empty-ring {
            width: 40px;
            height: 40px;
            border-radius: 9999px;
            border: 10px solid var(--sn-solar-ring);
            margin-bottom: 16px;
        }

        .empty-prompt p {
            margin: 0;
            color: var(--sn-muted);
            max-width: 55ch;
        }

        pre {
            white-space: pre-wrap;
            overflow-x: auto;
            font-size: 0.8125rem;
            background: var(--sn-stone-soft);
            color: var(--sn-ink);
            padding: 16px;
            margin: 16px 0 0;
        }

        footer {
            border-top: 1px solid var(--sn-hairline);
            background-color: var(--sn-white);
        }

        .footer-inner {
            max-width: 1200px;
            margin: 0 auto;
            padding: 24px 32px;
            display: flex;
            justify-content: space-between;
            gap: 16px;
            flex-wrap: wrap;
            font-size: 0.875rem;
            color: var(--sn-muted);
        }

        .footer-id {
            color: var(--sn-ink);
            font-weight: 500;
        }

        @media (max-width: 900px) {
            .shell {
                grid-template-columns: minmax(0, 1fr);
            }

            .results-pane {
                padding: 32px 16px;
            }

            .form-pane {
                border-left: 0;
                border-top: 1px solid var(--sn-hairline);
            }

            .form-band,
            .triband-meta {
                padding-left: 16px;
                padding-right: 16px;
            }

            .topbar-inner,
            .footer-inner {
                padding-left: 16px;
                padding-right: 16px;
            }

            .rate-item {
                grid-template-columns: 32px minmax(0, 1fr);
            }

            .rate-cost {
                grid-column: 2;
                text-align: left;
            }
        }
    </style>
</head>
<body>
    <header class="topbar">
        <div class="topbar-inner">
            <a class="wordmark" href="ongkir1web.php">RAJA<span class="wordmark-o" aria-hidden="true"></span>NGKIR</a>
            <span class="topbar-mode">PHP cURL · Komerce API</span>
        </div>
    </header>

    <main class="shell">
        <section class="results-pane" aria-label="Hasil perhitungan tarif RajaOngkir">
            <h1>Tarif Pengiriman Domestik</h1>
            <p class="lead">Klien HTTP cURL langsung ke endpoint Shipping Cost RajaOngkir (Komerce API v1) menggunakan variabel lingkungan <code>RAJAONGKIR_API_KEY</code>.</p>

            <?php
            if ($_SERVER['REQUEST_METHOD'] === 'POST') {
                // Isi dengan API key dari baris "Shipping Cost", bukan "Payment API".
                $envFile = __DIR__ . '/.env';
                $env = [];
                if (file_exists($envFile)) {
                    $parsedEnv = parse_ini_file($envFile);
                    if (is_array($parsedEnv)) {
                        $env = $parsedEnv;
                    }
                }

                $apiKey = getenv('RAJAONGKIR_API_KEY') ?: ($env['RAJAONGKIR_API_KEY'] ?? 'ISI_API_KEY_SHIPPING_COST_KAMU');

                if ($apiKey === 'ISI_API_KEY_SHIPPING_COST_KAMU') {
                    echo "
                    <div class='status-error' role='alert'>
                        API key belum diisi. Klik <b>Show Key</b> pada menu Developer &gt; Settings, baris <b>Shipping Cost</b>, lalu simpan pada <code>.env</code> atau environment variable <code>RAJAONGKIR_API_KEY</code>.
                    </div>";
                } else {
                    $curl = curl_init();

                    curl_setopt_array($curl, [
                        CURLOPT_URL => "https://rajaongkir.komerce.id/api/v1/calculate/domestic-cost",
                        CURLOPT_RETURNTRANSFER => true,
                        CURLOPT_SSL_VERIFYPEER => false,
                        CURLOPT_SSL_VERIFYHOST => false,
                        CURLOPT_TIMEOUT => 60,
                        CURLOPT_POST => true,
                        CURLOPT_POSTFIELDS => http_build_query([
                            "origin" => $origin,
                            "destination" => $destination,
                            "weight" => $weight,
                            "courier" => $courier,
                            "price" => "lowest",
                        ]),
                        CURLOPT_HTTPHEADER => [
                            "Accept: application/json",
                            "key: " . $apiKey,
                            "Content-Type: application/x-www-form-urlencoded",
                        ],
                    ]);

                    $result = curl_exec($curl);
                    $error = curl_error($curl);
                    $httpCode = curl_getinfo($curl, CURLINFO_HTTP_CODE);
                    curl_close($curl);

                    if ($error) {
                        echo "<div class='status-error' role='alert'>" . htmlspecialchars($error) . "</div>";
                    } else {
                        $response = json_decode($result, true);

                        if (isset($response['data']) && count($response['data']) > 0) {
                            $count = count($response['data']);
                            echo "
                            <div class='status-banner' role='status'>
                                <span class='status-dot' aria-hidden='true'></span>
                                <span>Ditemukan <strong>" . htmlspecialchars((string) $count) . "</strong> layanan pengiriman untuk rute terpilih.</span>
                            </div>";

                            echo "<div class='rate-ledger'>";
                            $idx = 1;
                            foreach ($response['data'] as $ongkir) {
                                $num = str_pad((string) $idx, 2, '0', STR_PAD_LEFT);
                                echo "
                                <article class='rate-item'>
                                    <span class='rate-num'>" . $num . "</span>
                                    <div>
                                        <h2 class='rate-title'>" . htmlspecialchars($ongkir['name']) . " · " . htmlspecialchars($ongkir['service']) . "</h2>
                                        <p class='rate-desc'>" . htmlspecialchars($ongkir['description']) . "</p>
                                    </div>
                                    <div class='rate-cost'>
                                        <span class='rate-price'>Rp " . number_format((float) $ongkir['cost'], 0, ',', '.') . "</span>
                                        <span class='rate-etd'>" . htmlspecialchars($ongkir['etd']) . "</span>
                                    </div>
                                </article>";
                                $idx++;
                            }
                            echo "</div>";
                        } else {
                            echo "
                            <div class='status-error' role='alert'>
                                Data ongkir tidak ditemukan. HTTP Code: " . htmlspecialchars((string) $httpCode) . "
                                <pre>" . htmlspecialchars(print_r($response, true)) . "</pre>
                            </div>";
                        }
                    }
                }
            } else {
                echo "
                <div class='empty-prompt'>
                    <div class='empty-ring' aria-hidden='true'></div>
                    <p>Pilih kota asal, kota tujuan, berat paket dalam gram, dan kurir pada panel estimator di samping untuk mengambil tarif langsung dari RajaOngkir API.</p>
                </div>";
            }
            ?>
        </section>

        <aside class="form-pane" aria-label="Parameter permintaan ongkir">
            <form method="POST">
                <div class="form-band">
                    <h2>Parameter Pengiriman</h2>

                    <div class="field">
                        <label for="origin">Kota Asal</label>
                        <select id="origin" name="origin" required>
                            <?php foreach ($cities as $id => $label): ?>
                                <option value="<?php echo htmlspecialchars($id); ?>" <?php echo ((string) $origin === (string) $id) ? 'selected' : ''; ?>>
                                    <?php echo htmlspecialchars($label); ?>
                                </option>
                            <?php endforeach; ?>
                        </select>
                    </div>

                    <div class="field">
                        <label for="destination">Kota Tujuan</label>
                        <select id="destination" name="destination" required>
                            <?php foreach ($cities as $id => $label): ?>
                                <option value="<?php echo htmlspecialchars($id); ?>" <?php echo ((string) $destination === (string) $id) ? 'selected' : ''; ?>>
                                    <?php echo htmlspecialchars($label); ?>
                                </option>
                            <?php endforeach; ?>
                        </select>
                    </div>

                    <div class="field">
                        <label for="weight">Berat (gram)</label>
                        <input
                            id="weight"
                            type="number"
                            name="weight"
                            min="1"
                            required
                            value="<?php echo htmlspecialchars((string) $weight); ?>"
                            placeholder="1000"
                        >
                    </div>

                    <div class="field">
                        <label for="courier">Kurir</label>
                        <select id="courier" name="courier" required>
                            <?php foreach ($couriers as $code => $name): ?>
                                <option value="<?php echo htmlspecialchars($code); ?>" <?php echo ((string) $courier === (string) $code) ? 'selected' : ''; ?>>
                                    <?php echo htmlspecialchars($name); ?>
                                </option>
                            <?php endforeach; ?>
                        </select>
                    </div>
                </div>

                <div class="triband-meta">
                    <div class="triband-meta-row">
                        <span class="triband-meta-key">Endpoint</span>
                        <span class="triband-meta-val">domestic-cost (v1)</span>
                    </div>
                    <div class="triband-meta-row">
                        <span class="triband-meta-key">Metode</span>
                        <span class="triband-meta-val">POST · cURL</span>
                    </div>
                </div>

                <button type="submit" class="cta-btn">Hitung Ongkir</button>
            </form>
        </aside>
    </main>

    <footer>
        <div class="footer-inner">
            <span class="footer-id">Muhammad Sultan Hafidz Herawan · S1 Sistem Informasi · Fakultas Teknologi Cerdas (FTC) · UDINUS</span>
            <span>RajaOngkir Komerce REST Client (ongkir1web.php)</span>
        </div>
    </footer>
</body>
</html>
