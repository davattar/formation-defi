// Modules 6 à 10 — Formation Finance Décentralisée (DeFi) 100% Gratuite
// Équivalent pédagogique du Certificat Blockchain & DeFi — Dauphine-PSL (54h / 6 000 € -> 0 €)
window.DEFI_MODULES_6_10 = [
  {
    id: 'm6',
    number: 6,
    title: 'DEX — Pools de liquidité — Swap — Crédit décentralisé — Options & Stablecoins',
    shortTitle: 'DEX, AMM, Lending & Dérivés',
    hours: 9,
    sessions: '3 × 3h',
    dauphineRef: 'Charlotte Eli (Atlendis), David Bouba & Cyrille Pastour (Swaap)',
    level: 'Avancé (Quant)',
    category: 'finance',
    summary: 'Le cœur quantitatif et financier du certificat : mathématiques complètes des AMM (x·y=k, Impermanent Loss, LVR, liquidité concentrée v3), prêt/emprunt collatéralisé et sous-collatéralisé (Aave, Morpho, Atlendis), dérivés/options on-chain et autopsie des stablecoins algorithmiques (Terra/UST).',
    objectives: [
      'Démontrer et calculer manuellement un swap Constant Product (frais 0,3%), le Price Impact, l\'Impermanent Loss et le concept de LVR.',
      'Maîtriser la liquidité concentrée Uniswap v3, StableSwap (Curve), les agrégateurs/Intents et les mécanismes MEV (sandwich, arbitrage).',
      'Calculer le Health Factor, le prix de liquidation, le modèle de taux d\'intérêt coudé et les flux d\'un Flash Loan sur Aave / Morpho.',
      'Analyser le fonctionnement des perpétuels, des options décentralisées et la spirale de la mort des stablecoins algorithmiques (Terra/UST).'
    ],
    lessons: [
      {
        id: 'm6-l1',
        title: '6.1 DEX & AMM : Constant Product, Impermanent Loss, LVR & Liquidité concentrée',
        duration: '2h45',
        contentHtml: `
          <p class="lead">Sur une blockchain à blocs discrets et frais de gas élevés, maintenir un carnet d'ordres central (CLOB) on-chain est historiquement coûteux (chaque annulation d'ordre paie du gas). La DeFi a inventé l'<strong>Automated Market Maker (AMM)</strong> : des réserves déposées par des fournisseurs de liquidité (LP) tarifées algorithmiquement.</p>
          <h4>1. Constant Product Market Maker (Uniswap v2)</h4>
          <p>Soit une pool contenant des réserves \\(x\\) du token A et \\(y\\) du token B. L'invariant fondamental impose :</p>
          <p class="formula-block">\\[x \\cdot y = k \\qquad \\text{et prix marginal instantané : } P = \\frac{y}{x}\\]</p>
          <p>Pour un ordre d'achat entrant \\(\\Delta x\\) soumis à des frais \\(\\gamma\\) (ex. \\(\\gamma = 0{,}003\\) soit 0,3%), le montant effectivement reçu \\(\\Delta y\\) vaut :</p>
          <p class="formula-block">\\[\\Delta y = \\frac{y \\cdot \\Delta x (1 - \\gamma)}{x + \\Delta x (1 - \\gamma)}\\]</p>
          <p>Plus \\(\\Delta x\\) est grand par rapport à la réserve \\(x\\), plus le prix moyen d'exécution se dégrade : c'est le <strong>Price Impact</strong> (à distinguer du <em>Slippage</em>, qui mesure l'écart entre le prix attendu et le prix réellement exécuté suite à d'autres transactions dans le bloc).</p>
          <h4>2. Impermanent Loss (IL) — démonstration exacte</h4>
          <p>Supposons qu'un LP dépose 50%/50% de valeur dans une pool ETH/USDC, puis que le prix relatif de l'ETH soit multiplié par \\(r = P_1 / P_0\\). La valeur du portefeuille LP par rapport à un simple <em>HODL</em> (sans frais accumulés) subit une perte dite « impermanente » (mais <strong>définitive dès le retrait</strong>) :</p>
          <p class="formula-block">\\[\\text{IL}(r) = \\frac{2\\sqrt{r}}{1 + r} - 1\\]</p>
          <ul>
            <li>\\(r = 1{,}25\\times\\) (+25%) → \\(\\text{IL} = -0{,}62\\%\\)</li>
            <li>\\(r = 2\\times\\) (+100%) → \\(\\text{IL} = -5{,}72\\%\\)</li>
            <li>\\(r = 4\\times\\) (+300%) → \\(\\text{IL} = -20{,}00\\%\\)</li>
            <li>\\(r = 5\\times\\) (+400%) → \\(\\text{IL} = -25{,}46\\%\\)</li>
          </ul>
          <h4>3. LVR (Loss-Versus-Rebalancing) &amp; AMM de nouvelle génération</h4>
          <p>Les travaux de Milionis, Moallemi, Roughgarden &amp; Zhang (2022) — ainsi que les protocoles comme <strong>Swaap</strong> (fondé par deux intervenants de Dauphine-PSL !) — montrent que le vrai coût récurrent des LPs est le <strong>LVR</strong> : la perte continue causée par les arbitragistes informés qui achètent systématiquement à l'AMM un prix périmé dès que le marché central (Binance/Coinbase) bouge (<em>adverse selection / toxic flow</em>). Les frais de swap doivent dépasser le LVR pour qu'un LP soit rentable net.</p>
          <h4>4. Liquidité concentrée (Uniswap v3), StableSwap &amp; Intents</h4>
          <ul>
            <li><strong>Uniswap v3</strong> : les LPs concentrent leur liquidité dans une plage \\([P_a, P_b]\\) découpée en <em>ticks</em> discrets. Efficience du capital jusqu'à ×4 000 sur des paires stables, mais l'Impermanent Loss est amplifiée proportionnellement et la position devient un NFT ERC-721 (100% exposée à l'actif perdant hors de la plage).</li>
            <li><strong>StableSwap (Curve)</strong> : courbe hybride entre somme constante (\\(x+y=C\\), zéro slippage autour de 1:1) et produit constant (\\(xy=k\\)) pour les paires corrélées (USDC/USDT, stETH/ETH).</li>
            <li><strong>Agrégateurs &amp; Intents (CoW Swap, 1inch, UniswapX)</strong> : au lieu de fixer une route rigide, l'utilisateur signe une <em>intention</em> (ex. « min 2 980 USDC pour 1 ETH ») que des <em>solvers</em> professionnels mettent en concurrence hors chaîne (protège contre les attaques sandwich MEV via enchères par lots).</li>
          </ul>
        `,
        keyTakeaways: [
          'Un AMM constant product ne perd pas d\'argent sur un aller-retour parfait du prix, mais subit systématiquement le LVR face aux arbitragistes rapides.',
          'La liquidité concentrée (v3) démultiplie les frais captés en range mais amplifie l\'exposition directionnelle et exige une gestion active.',
          'Utilisez le simulateur AMM & Impermanent Loss dans l\'onglet Labo DeFi pour vérifier vos calculs en direct !'
        ]
      },
      {
        id: 'm6-l2',
        title: '6.2 Prêt / Emprunt décentralisé, Liquidations, Flash Loans & Crédit institutionnel',
        duration: '2h30',
        contentHtml: `
          <p>Les marchés monétaires DeFi (Aave v3, Compound v3, Morpho Blue) remplacent la banque de crédit traditionnelle par des pools autonomes régies par le <strong>sur-collatéral</strong>, un <strong>algorithme de taux d'intérêt</strong> et des <strong>liquidations instantanées sans recours humain</strong>.</p>
          <h4>1. Health Factor &amp; mécanique de liquidation</h4>
          <p>Chaque emprunteur dépose des collatéraux \\(C_i\\) dotés d'un seuil de liquidation \\(\\text{LT}_i\\) (ex. 82,5% pour ETH sur Aave) et emprunte une dette \\(D\\). Sa solvabilité est mesurée en temps réel par son <strong>Health Factor (HF)</strong> :</p>
          <p class="formula-block">\\[\\text{HF} = \\frac{\\sum_{i} C_i \\cdot \\text{LT}_i}{D}\\]</p>
          <ul>
            <li>Tant que \\(\\text{HF} \\ge 1\\), la position est saine. Note : la LTV maximale à l'emprunt (ex. 80%) est toujours inférieure au seuil de liquidation (82,5%) pour créer un tampon de sécurité.</li>
            <li>Dès que \\(\\text{HF} < 1\\), n'importe quel bot liquidateur peut rembourser une partie de la dette \\(D\\) et saisir l'équivalent en collatéral majoré d'une <strong>prime de liquidation (bonus)</strong> de ~5% à 10%.</li>
            <li>Si la chute du prix est plus brutale que la liquidité on-chain disponible, le protocole accumule de la <strong>bad debt</strong> (dette irrécouvrable), absorbée par un fonds de réserve / Safety Module.</li>
          </ul>
          <h4>2. Courbe de taux d'intérêt coudée (Kinked Interest Rate Model)</h4>
          <p>Le taux d'utilisation d'une pool vaut \\(U = \\frac{\\text{Emprunté}}{\\text{Déposé}}\\). Tant que \\(U < U_{\\text{opt}}\\) (ex. 80–90%), le taux d'emprunt monte doucement pour encourager le crédit. Au-delà de \\(U_{\\text{opt}}\\), la pente explose (ex. jusqu'à 100%+ APR) afin d'inciter les emprunteurs à rembourser et d'attirer de nouveaux prêteurs — empêchant l'illiquidité (impossibilité de retirer).</p>
          <h4>3. Flash Loans : l'innovation purement blockchain</h4>
          <p>Grâce à l'<strong>atomicité</strong> de l'EVM, un smart contract peut emprunter des dizaines de millions de dollars <strong>sans aucun collatéral</strong>, exécuter des opérations arbitraires (arbitrage multi-DEX, refinancement de dette, swap de collatéral), et rembourser principal + frais (ex. 0,05%) <strong>avant la fin de la même transaction</strong>. Si le remboursement échoue, toute la transaction est annulée (<em>revert</em>) comme si l'emprunt n'avait jamais eu lieu.</p>
          <h4>4. Architecture modulaire (Morpho Blue) &amp; Crédit sous-collatéralisé (Atlendis / Maple)</h4>
          <p>Les pools monolithiques mutualisent le risque (un seul actif toxique peut vider tout Aave). <strong>Morpho Blue</strong> isole chaque marché (1 collatéral, 1 actif emprunté, 1 oracle, 1 LLTV immuable) et délègue la curation de risque à des gestionnaires professionnels (MetaMorpho vaults). En parallèle, le <strong>crédit institutionnel non/sous-collatéralisé</strong> (ex. <strong>Atlendis</strong>, cofondé par Charlotte Eli et Stéphane Coquet à Dauphine) combine smart contracts de gestion de flux, évaluation de crédit hors-chaîne et KYC/KYB pour financer de vraies entreprises (fonds de roulement, fintechs).</p>
        `,
        keyTakeaways: [
          'En DeFi classique (Aave/Compound), la sécurité repose sur le sur-collatéral et la liquidité de liquidation plutôt que sur l\'identité de l\'emprunteur.',
          'Surveillez toujours le taux d\'utilisation U et le prix exact de liquidation de vos positions (à tester dans le Labo DeFi).',
          'Les Flash Loans sont un outil neutre d\'efficience de marché, souvent détournés pour amplifier les failles d\'oracle ou de logique.'
        ]
      },
      {
        id: 'm6-l3',
        title: '6.3 Dérivés & Options décentralisées (Perps, Vaults & AMM d\'options)',
        duration: '1h45',
        contentHtml: `
          <p>Les marchés dérivés représentent plus de 70% des volumes cryptos mondiaux. On-chain, deux grandes familles se développent :</p>
          <ul>
            <li><strong>Contrats perpétuels (Perps)</strong> : contrats à terme sans échéance maintenant leur prix collé au spot via un <strong>funding rate</strong> périodique (si Perp &gt; Spot, les longs paient les shorts et inversement). Modèles clés : carnet d'ordres sur app-chain haute performance (<em>dYdX</em>, <em>Hyperliquid</em>) ou contrepartie en pool LP multi-actifs (<em>GMX</em>).</li>
            <li><strong>Options décentralisées (Calls / Puts)</strong> :
              <ul>
                <li><em>DOVs (DeFi Option Vaults — Ribbon/Aevo)</em> : automatisent la vente périodique de covered calls / cash-secured puts pour générer un rendement en prime (attention au risque de gain plafonné ou perte brutale en queue de distribution !).</li>
                <li><em>Carnets &amp; AMM d'options (Derive/Lyra, Panoptic)</em> : Panoptic transforme même une position Uniswap v3 hors de range en payoff équivalent à une option perpétuelle sans oracle !</li>
              </ul>
            </li>
          </ul>
          <p><strong>Défis techniques des options on-chain :</strong> le coût en gas du calcul de la formule de Black-Scholes et des Grecques (Delta, Gamma, Vega), l'extraction fiable d'une <em>volatilité implicite</em> sans carnet liquide, et l'efficience du collatéral (<em>portfolio margining</em>).</p>
        `,
        keyTakeaways: [
          'Le funding rate est le mécanisme d\'ancrage des contrats perpétuels autour du prix spot.',
          'Dans une stratégie de vente d\'options (DOV), le rendement affiché n\'est pas un "taux sans risque" mais la rémunération d\'un risque extrême vendu.'
        ]
      },
      {
        id: 'm6-l4',
        title: '6.4 Stablecoins crypto-collatéralisés & autopsie du krach Terra/UST (mai 2022)',
        duration: '2h',
        contentHtml: `
          <p>Comprendre pourquoi <strong>MakerDAO/Sky (DAI/USDS)</strong> et <strong>Liquity (LUSD)</strong> ont survécu à des chutes de -75% de l'ETH alors que <strong>Terra/UST</strong> s'est évaporé en 72 heures (45 Md$ détruits) est fondamental pour tout praticien DeFi :</p>
          <h4>Modèles résilients sur-collatéralisés</h4>
          <ul>
            <li><strong>MakerDAO / Sky (CDP — Collateralized Debt Positions)</strong> : émission de DAI/USDS contre ETH, wstETH et RWA (T-Bills via vaults institutionnels), stabilisé par le <em>PSM</em> (Peg Stability Module) et la <em>Stability Fee</em> / DSR (taux d'épargne).</li>
            <li><strong>Liquity (LUSD)</strong> : immuable, zéro gouvernance, collatéral ETH pur avec ratio minimal de 110% grâce à un <em>Stability Pool</em> préfinancé absorbant instantanément les liquidations.</li>
          </ul>
          <h4>Autopsie mathématique de la spirale de la mort Terra/UST-LUNA (mai 2022)</h4>
          <p>UST était un stablecoin algorithmique sans collatéral externe, garanti par un jeton endogène <strong>LUNA</strong> via un arbitrage de frappe/brûlage : tout utilisateur pouvait brûler 1 UST pour frapper 1 $ de LUNA fraîchement créé. Tant que la confiance tenait (soutenue artificiellement par un taux de 20% APY sur Anchor Protocol subventionné par des réserves), le système semblait stable.</p>
          <p><strong>Le mécanisme de rupture :</strong></p>
          <ol>
            <li>Des retraits massifs sur Anchor (2 Md$+) déséquilibrent la pool Curve <code>UST/3CRV</code> : le prix marché de l'UST glisse à 0,98 $.</li>
            <li>Les arbitragistes achètent UST à 0,98 $ et le brûlent contre 1 $ de LUNA qu'ils revendent aussitôt : cela fait chuter le prix du LUNA.</li>
            <li>La baisse du LUNA oblige le protocole à <strong>émettre exponentiellement plus de LUNA</strong> pour rembourser chaque dollar d'UST brûlé (hyperinflation : de ~350 M à plus de <strong>6 500 Md de LUNA</strong> en 3 jours !).</li>
            <li>La capitalisation totale du LUNA devient inférieure au stock d'UST à couvrir (<em>insolvabilité endogène</em>) : ruée bancaire finale, UST s'effondre sous 0,05 $ et LUNA tend vers 0.</li>
          </ol>
        `,
        keyTakeaways: [
          'Un collatéral endogène (dont la valeur dépend directement du succès du stablecoin lui-même) échoue systématiquement en situation de panique.',
          'Tout rendement fixe artificiellement élevé (20% APY sur Anchor) doit immédiatement déclencher une alerte : "si vous ne voyez pas d\'où vient le yield, vous êtes le yield".'
        ]
      }
    ],
    lab: {
      title: 'TP 6 — 3 exercices quantitatifs corrigés (AMM, IL & Liquidation Aave)',
      objective: 'Savoir calculer à la main puis vérifier dans le simulateur Labo DeFi les grandeurs fondamentales d\'un swap Uniswap v2, d\'une Impermanent Loss et d\'un Health Factor Aave.',
      duration: '1h30',
      language: 'python',
      description: 'Résolvez ces trois exercices sur papier avant de lancer le code Python ou d\'utiliser l\'onglet Labo DeFi de ce site pour vérifier vos réponses.',
      steps: [
        'Exercice A (Swap Uniswap v2) : Pool de 100 ETH et 300 000 USDC (prix = 3 000 USDC). Un trader vend 10 ETH avec frais 0,3%. Calculer le nombre exact d\'USDC reçus, le prix moyen d\'exécution et le Price Impact %.',
        'Exercice B (Impermanent Loss) : Un LP dépose 1 ETH + 3 000 USDC (= 6 000 $). Le prix de l\'ETH double (r = 2, soit 6 000 $), puis quadruple (r = 4, soit 12 000 $). Calculer la valeur HODL, la valeur LP et l\'IL % exacte.',
        'Exercice C (Lending Aave) : Dépôt de 10 ETH à 3 000 $ (= 30 000 $), seuil de liquidation LT = 82,5%. Emprunt de 18 000 USDC. Calculer le Health Factor actuel et le prix exact de l\'ETH déclenchant la liquidation.'
      ],
      codeSnippet: `import math

# Exercice A — Swap Constant Product (Uniswap v2, frais 0,3%)
x, y, dx, fee = 100.0, 300_000.0, 10.0, 0.003
p_spot = y / x
dy = (y * dx * (1 - fee)) / (x + dx * (1 - fee))
p_exec = dy / dx
price_impact = (1 - (p_exec / p_spot)) * 100
print(f"[Ex A] USDC reçus = {dy:,.2f} | Prix exec = {p_exec:,.2f} $ | Price impact (frais incl.) = {price_impact:.2f}%")

# Exercice B — Impermanent Loss
for r in [2.0, 4.0]:
    il = (2 * math.sqrt(r) / (1 + r) - 1) * 100
    hodl_val = 3000 * r + 3000
    lp_val = hodl_val * (1 + il / 100)
    print(f"[Ex B] r={r}x -> HODL={hodl_val:,.0f}$ | LP={lp_val:,.0f}$ | IL={il:.2f}% (écart={lp_val-hodl_val:,.0f}$)")

# Exercice C — Health Factor & Prix de liquidation Aave
eth_qty, eth_price, lt, debt = 10.0, 3000.0, 0.825, 18_000.0
hf = (eth_qty * eth_price * lt) / debt
liq_price = debt / (eth_qty * lt)
print(f"[Ex C] Health Factor = {hf:.3f} | Prix de liquidation ETH = {liq_price:,.2f} $ (-{(1-liq_price/eth_price)*100:.1f}%)")`,
      solutionNotes: 'Résultats exacts : Ex A : 27 199,78 USDC reçus, prix moyen 2 719,98 $/ETH, impact 9,33% (car 10 ETH représente 10% de la réserve !). Ex B : pour r=2x, HODL=9 000 $, LP=8 485 $, IL=-5,72% ; pour r=4x, HODL=15 000 $, LP=12 000 $, IL=-20,00%. Ex C : HF=1,375, liquidation déclenchée dès que l\'ETH tombe à 2 181,82 $ (-27,3%).'
    },
    resources: [
      { id: 'm6-r1', title: 'Berkeley DeFi MOOC — Cours complets (DEX, Lending, MEV, Stablecoins)', provider: 'UC Berkeley RDI', type: 'MOOC Univ.', lang: 'EN', duration: '15h+ (100% gratuit)', url: 'https://defi-learning.org/', description: 'L\'équivalent académique mondial le plus proche du Module 6 de Dauphine-PSL (vidéos + slides + lectures).' },
      { id: 'm6-r2', title: 'Decentralized Finance: On Blockchain- and Smart Contract-Based Financial Markets', provider: 'Fabian Schär (Fed. St. Louis, 2021)', type: 'Article Académique', lang: 'EN', duration: '1h30', url: 'https://edoc.unibas.ch/82155/1/decentralized-finance-on-blockchain-and-smart-contract-based-financial-markets.pdf', description: 'L\'article fondateur le plus cité au monde formalisant la stack DeFi, les risques de composabilité et les primitives.' },
      { id: 'm6-r3', title: 'Uniswap v3 Core Whitepaper (PDF)', provider: 'Uniswap Labs', type: 'Whitepaper', lang: 'EN', duration: '1h30', url: 'https://uniswap.org/whitepaper-v3.pdf', description: 'Équations complètes de la liquidité concentrée, des ticks et du calcul des frais cumulés.' },
      { id: 'm6-r4', title: 'Uniswap Developer Documentation (v2 / v3 / v4)', provider: 'Uniswap', type: 'Doc protocole', lang: 'EN', duration: '2h', url: 'https://developers.uniswap.org/', description: 'Guides d\'intégration, architecture hooks Uniswap v4 et gestion du slippage.' },
      { id: 'm6-r5', title: 'Aave v3 Technical Documentation', provider: 'Aave', type: 'Doc protocole', lang: 'EN', duration: '1h30', url: 'https://aave.com/docs', description: 'Fonctionnement des aTokens, eMode, Isolation Mode, liquidations et Flash Loans.' },
      { id: 'm6-r6', title: 'Morpho Protocol Documentation (Blue & Vaults)', provider: 'Morpho Labs', type: 'Doc protocole', lang: 'EN', duration: '1h', url: 'https://docs.morpho.org/', description: 'Référence française mondiale sur le lending modulaire isolé et la gestion de risque institutionnelle.' },
      { id: 'm6-r7', title: 'Flashbots Documentation (MEV & PBS)', provider: 'Flashbots', type: 'Doc technique', lang: 'EN', duration: '1h', url: 'https://docs.flashbots.net/', description: 'Comprendre la supply chain MEV (searchers, builders, relays) et les outils de protection contre le sandwich.' },
      { id: 'm6-r8', title: 'RareSkills — The Uniswap v2/v3 Book (Gratuit)', provider: 'RareSkills', type: 'Livre gratuit', lang: 'EN', duration: 'Référence', url: 'https://www.rareskills.io/', description: 'Explications mathématiques limpides des invariants AMM, du fixed-point arithmetic et de la sécurité DeFi.' }
    ],
    quiz: [
      {
        question: 'Dans une pool Uniswap v2 contenant 100 ETH et 300 000 USDC, quel est l\'ordre de grandeur de l\'Impermanent Loss si le prix de l\'ETH quadruple (×4) ?',
        options: ['-5,72%', '-10,00%', '-20,00%', '-50,00%'],
        correctIndex: 2,
        explanation: 'IL(r) = 2√r / (1 + r) - 1. Pour r = 4 : (2×2)/(1+4) - 1 = 4/5 - 1 = -20,00% avant prise en compte des frais de trading gagnés.'
      },
      {
        question: 'Que désigne précisément le LVR (Loss-Versus-Rebalancing) pour un fournisseur de liquidité AMM ?',
        options: [
          'Les frais de gas payés pour approuver le token ERC-20',
          'La perte récurrente causée par la sélection adverse (arbitragistes exploitant un prix AMM temporairement en retard sur le marché externe)',
          'Le taux de commission prélevé par le front-end Uniswap',
          'La fiscalité sur les plus-values en France'
        ],
        correctIndex: 1,
        explanation: 'Le LVR mesure l\'écart de performance entre la pool AMM et un portefeuille dynamique rééquilibré au prix de marché externe (coût structurel du flux toxique).'
      },
      {
        question: 'Un emprunteur Aave a 20 000 $ d\'ETH en collatéral (LT = 80%) et une dette de 16 000 USDC. Quel est son Health Factor ?',
        options: ['0,80', '1,00 (seuil critique de liquidation)', '1,25', '1,60'],
        correctIndex: 1,
        explanation: 'HF = (20 000 × 0,80) / 16 000 = 16 000 / 16 000 = 1,00. La moindre baisse du prix de l\'ETH déclenche immédiatement la liquidation.'
      },
      {
        question: 'Pourquoi les protocoles de lending utilisent-ils une courbe de taux d\'intérêt "coudée" (kinked rate model) ?',
        options: [
          'Pour maintenir un taux fixe à 0% en permanence',
          'Pour faire bondir fortement les taux lorsque le taux d\'utilisation approche 100%, évitant une crise d\'illiquidité pour les retraits',
          'Pour contourner la réglementation MiCA',
          'Pour calculer automatiquement l\'Impermanent Loss'
        ],
        correctIndex: 1,
        explanation: 'Au-delà du taux d\'utilisation optimal (kink), le coût d\'emprunt grimpe brutalement afin d\'inciter aux remboursements et attirer de nouveaux déposants.'
      },
      {
        question: 'Quelle condition rend un Flash Loan possible sans aucun collatéral ?',
        options: [
          'Le dépôt d\'un justificatif de domicile KYC',
          'L\'atomicité transactionnelle EVM : si le prêt + frais ne sont pas remboursés avant la fin de la transaction, l\'intégralité est annulée (revert)',
          'La garantie de la Banque Centrale Européenne',
          'Un verrouillage de 4 ans en veCRV'
        ],
        correctIndex: 1,
        explanation: 'Si le prêteur ne récupère pas ses fonds dans le même bloc / la même transaction, l\'état global revient exactement à ce qu\'il était avant le prêt (risque de crédit nul).'
      },
      {
        question: 'Quel est le principal défaut structurel qui a provoqué la destruction de Terra/UST en mai 2022 ?',
        options: [
          'Un hack du bridge Bitcoin',
          'Un collatéral purement endogène (LUNA) dont la valeur s\'effondre en même temps que la confiance dans le stablecoin (spirale hyperinflationniste)',
          'Une erreur de virgule flottante dans Ethereum',
          'Une interdiction d\'Uniswap en Europe'
        ],
        correctIndex: 1,
        explanation: 'Lorsque le collatéral n\'est pas exogène (fiat/T-Bills/ETH), une perte de parité force à émettre toujours plus du jeton de garantie, ce qui fait plonger son prix et accélère l\'insolvabilité.'
      },
      {
        question: 'Quel est l\'avantage principal de Morpho Blue par rapport à une pool monolithique classique ?',
        options: [
          'Il supprime totalement le besoin d\'oracles',
          'Il isole les marchés (1 paire collatéral/emprunt, risque non mutualisé) avec une couche optionnelle de vaults gérés par des curateurs',
          'Il fonctionne uniquement sur Bitcoin Lightning',
          'Il garantit un rendement de 20% fixe'
        ],
        correctIndex: 1,
        explanation: 'L\'isolation du risque empêche qu\'un actif défaillant ou manipulé ne contamine les autres marchés de prêt.'
      },
      {
        question: 'Comment un contrat perpétuel (Perp) maintient-il son prix proche du prix spot du sous-jacent sans date d\'échéance ?',
        options: [
          'Par un rachat quotidien de la Fed',
          'Via un mécanisme de Funding Rate : si le perp s\'échange au-dessus du spot, les longs paient les shorts (et inversement)',
          'Par l\'interdiction des ordres de vente',
          'En convertissant les contrats en NFT chaque semaine'
        ],
        correctIndex: 1,
        explanation: 'Le taux de financement incitatif ramène continuellement la demande vers le prix de référence spot.'
      }
    ]
  },

  {
    id: 'm7',
    number: 7,
    title: 'Réglementation des crypto-actifs et de la DeFi',
    shortTitle: 'Réglementation & MiCA',
    hours: 3,
    sessions: '1 × 3h',
    dauphineRef: 'Charles Moussy (Directeur Innovation & Finance Digitale — AMF)',
    level: 'Juridique / Conformité',
    category: 'regulation',
    summary: 'Maîtriser le cadre réglementaire européen et français : transition du régime PSAN français vers le règlement MiCA (UE 2023/1114), Régime Pilote DLT, Travel Rule (TFR) et pistes de régulation de la DeFi (AMF / ACPR / ESMA).',
    objectives: [
      'Distinguer les 3 catégories de jetons MiCA (EMT, ART, autres crypto-actifs) et la frontière avec les instruments financiers (MiFID II / Régime Pilote DLT).',
      'Expliquer les exigences d\'agrément PSCA (ex-PSAN), le passeport européen et les obligations LCB-FT / Travel Rule (TFR).',
      'Analyser le statut juridique délicat de la DeFi (Considérant 22 MiCA, rapport ACPR 2023, responsabilité des front-ends et clés admin).'
    ],
    lessons: [
      {
        id: 'm7-l1',
        title: '7.1 De la Loi PACTE (PSAN) au Règlement européen MiCA (UE 2023/1114)',
        duration: '1h',
        contentHtml: `
          <p>En 2019, la France a été pionnière avec la <strong>Loi PACTE</strong> créant le statut <strong>PSAN</strong> (Prestataire de Services sur Actifs Numériques) supervisé par l'AMF et l'ACPR. Le règlement européen <strong>MiCA (Markets in Crypto-Assets, UE 2023/1114)</strong> harmonise désormais ce cadre dans les 27 États membres (application stablecoins depuis juin 2024, PSCA depuis décembre 2024, période transitoire française jusqu'au 30 juin 2026).</p>
          <h4>Les 3 catégories de crypto-actifs sous MiCA</h4>
          <div class="overflow-x-auto my-4">
            <table class="min-w-full">
              <thead><tr><th>Catégorie MiCA</th><th>Définition</th><th>Exemples</th><th>Exigences clés émetteur</th></tr></thead>
              <tbody>
                <tr><td><strong>EMT</strong> (<em>E-Money Token</em>)</td><td>Référence à <strong>une seule</strong> monnaie officielle (fiat)</td><td>EURCV, EURC, USDC</td><td>Agrément établissement de monnaie électronique/crédit, rachat au pair 1:1, <strong>intérêts interdits</strong></td></tr>
                <tr><td><strong>ART</strong> (<em>Asset-Referenced Token</em>)</td><td>Référence à un panier de devises, matières premières ou autres actifs</td><td>Tokens indexés or/panier</td><td>Agrément dédié, réserves ségréguées, plafonds de volume si hors €</td></tr>
                <tr><td><strong>Autres crypto-actifs</strong></td><td>Utility tokens et crypto-actifs divers hors MiFID II</td><td>Tokens d'usage, certains tokens de gouvernance</td><td>Publication d'un <strong>Whitepaper réglementaire</strong> notifié à l'AMF, règles anti-abus de marché</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Attention à l'exclusion MiFID II :</strong> un token représentant une action, une obligation ou une part de fonds n'est <em>pas</em> couvert par MiCA mais par le droit financier classique (et le <strong>Régime Pilote DLT UE 2022/858</strong> pour les infrastructures de marché tokenisées).</p>
        `,
        keyTakeaways: [
          'MiCA crée un passeport européen unique pour les PSCA (CASP) et interdit toute rémunération/intérêt direct sur les EMT/ART par les émetteurs et PSCA.',
          'Les titres financiers tokenisés (Security Tokens) restent régis par MiFID II / Régime Pilote DLT, pas par MiCA.'
        ]
      },
      {
        id: 'm7-l2',
        title: '7.2 Statut PSCA, LCB-FT & Travel Rule (Règlement TFR)',
        duration: '1h',
        contentHtml: `
          <p>Tout acteur fournissant à titre professionnel des services sur crypto-actifs dans l'UE (garde/conservation, plateforme d'échange, exécution d'ordres, conseil, gestion de portefeuille, transfert) doit obtenir un agrément <strong>PSCA</strong> (Prestataire de Services sur Crypto-Actifs) auprès de son régulateur national (AMF en France).</p>
          <ul>
            <li><strong>Obligations prudentielles &amp; gouvernance</strong> : fonds propres minimums (50 k€ à 150 k€ ou 1/4 des frais fixes annuels), ségrégation stricte des actifs clients (protection en cas de faillite), résilience opérationnelle numérique (<strong>règlement DORA</strong>), prévention des abus de marché et délits d'initiés.</li>
            <li><strong>Travel Rule (Règlement TFR UE 2023/1113)</strong> : depuis fin 2024, les PSCA doivent collecter et transmettre l'identité de l'émetteur et du bénéficiaire pour chaque transfert crypto-vers-crypto (sans seuil minimal entre PSCA), et vérifier la détention effective pour les transferts &gt; 1 000 € vers/depuis un <em>self-hosted wallet</em>.</li>
          </ul>
        `,
        keyTakeaways: [
          'L\'agrément PSCA est bien plus exigeant que l\'ancien enregistrement PSAN simple (gouvernance, fonds propres, cybersécurité DORA).',
          'La Travel Rule (TFR) ne supprime pas les wallets auto-hébergés mais impose une vérification de propriété au-delà de 1 000 € en interaction avec un PSCA.'
        ]
      },
      {
        id: 'm7-l3',
        title: '7.3 Régulation de la DeFi : Considérant 22 de MiCA & position de l\'ACPR',
        duration: '1h',
        contentHtml: `
          <p>En principe, <strong>MiCA exclut de son champ les services fournis « de manière entièrement décentralisée sans aucun intermédiaire »</strong> (Considérant 22). Toutefois, les régulateurs européens adoptent une approche pragmatique de « substance over form » :</p>
          <ul>
            <li><strong>Le test de décentralisation réelle</strong> : si une équipe conserve des clés admin (upgrade proxy, pause d'urgence), perçoit des frais via un front-end commercial (<em>interface</em>), ou contrôle une majorité de tokens de gouvernance, le service est jugé <em>partiellement intermédié</em> et peut retomber dans le périmètre PSCA.</li>
            <li><strong>Document de réflexion ACPR (Banque de France, 2023)</strong> : propose trois axes majeurs pour la DeFi (« finance désintermédiée ») : (1) renforcer la sécurité des blockchains sous-jacentes et l'audit/certification des smart contracts ; (2) encadrer les <strong>interfaces (front-ends) et agrégateurs</strong> qui constituent des points d'accès contrôlables ; (3) clarifier la gouvernance juridique des DAOs et les obligations de conformité des protocoles ouverts.</li>
            <li><strong>Risque international (FATF/GAFI &amp; sanctions OFAC)</strong> : même sans siège social en UE, tout acteur qui cible des résidents européens (langue française, marketing, EUR) ou interagit avec des adresses sanctionnées s'expose à des risques pénaux et de blocage.</li>
          </ul>
        `,
        keyTakeaways: [
          'Se déclarer "DeFi" ne suffit jamais à échapper à la loi : les autorités regardent qui contrôle les clés admin, le domaine web et les flux de frais.',
          'Le papier de l\'ACPR (PDF dans les ressources) est la lecture incontournable pour comprendre la future réglementation "MiCA 2".'
        ]
      }
    ],
    lab: {
      title: 'TP 7 — Arbre de décision réglementaire MiCA / AMF sur 4 cas pratiques',
      objective: 'Classifier juridiquement 4 projets Web3 réalistes et identifier les agréments, whitepapers et risques LCB-FT applicables en France / UE.',
      duration: '1h',
      language: 'markdown',
      description: 'Pour chacun des 4 cas ci-dessous, répondez : (1) qualification du jeton/service, (2) texte applicable (MiCA / MiFID II / Régime Pilote / Hors champ), (3) obligation d\'agrément, (4) principal risque conformité.',
      steps: [
        'Cas 1 — Une banque française émet un jeton indexé 1:1 sur l\'Euro sur Ethereum public et souhaite offrir 3% d\'intérêt annuel aux détenteurs.',
        'Cas 2 — Une SAS parisienne déploie un DEX open-source mais exploite le site web officiel, prélève 0,15% de frais d\'interface et détient une clé multisig 2/3 permettant de mettre le contrat en pause.',
        'Cas 3 — Une startup propose à des particuliers de déposer leurs ETH sur son adresse et reverse un rendement de staking après commission de 12%.',
        'Cas 4 — Un émetteur lance un token obligataire versant un coupon annuel de 5% et remboursable à 5 ans, échangé sur une plateforme dédiée.'
      ],
      codeSnippet: `# Grille de correction synthétique (essayez d'abord par vous-même !)
Cas 1 (Stablecoin Euro à 3%)   -> Qualification : EMT (MiCA Titre IV).
  Alerte CRITIQUE : MiCA INTERDIT à l'émetteur et aux PSCA de verser des intérêts
  liés à la durée de détention d'un EMT ! (Nécessite de structurer un fonds monétaire tokenisé distinct).

Cas 2 (DEX + SAS + frais + multisig) -> Analyse substance-over-form :
  Le Considérant 22 (entier décentralisé) est fortement contestable à cause du front-end
  commercialisé et du pouvoir admin de pause. Risque de requalification en PSCA (échange/réception-transmission).

Cas 3 (Staking custodial) -> Service sur crypto-actifs / conservation & gestion :
  Exige un agrément PSCA (garde + gestion pour compte de tiers selon le mandat) + TFR + LCB-FT.

Cas 4 (Token obligataire) -> Instrument financier (titre de créance) :
  Hors MiCA ! Relève de MiFID II / Règlement Prospectus (ou Régime Pilote DLT si infrastructure dédiée).`,
      solutionNotes: 'Cet exercice reproduit exactement la démarche de qualification d\'une direction conformité ou de la Direction de l\'Innovation et de la Finance Digitale de l\'AMF.'
    },
    resources: [
      { id: 'm7-r1', title: 'Règlement MiCA (UE) 2023/1114 — Texte officiel intégral (FR)', provider: 'EUR-Lex', type: 'Texte légal', lang: 'FR', duration: 'Référence', url: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A32023R1114', description: 'Lire prioritairement les Considérants 18–26 (DeFi / NFT) et les définitions ART, EMT et PSCA.' },
      { id: 'm7-r2', title: 'Régime Pilote DLT (UE) 2022/858 — Titres financiers tokenisés', provider: 'EUR-Lex', type: 'Texte légal', lang: 'FR', duration: '45 min', url: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A32022R0858', description: 'Cadre européen d\'expérimentation pour la négociation et le règlement d\'actions/obligations sur blockchain.' },
      { id: 'm7-r3', title: 'ACPR / Banque de France — Finance « décentralisée » ou « désintermédiée » (DeFi)', provider: 'ACPR (Avril 2023)', type: 'Rapport PDF', lang: 'FR', duration: '1h30', url: 'https://acpr.banque-france.fr/fr/publications-et-statistiques/publications/finance-decentralisee-ou-desintermediee-defi-quelle-reponse-reglementaire', description: 'Le document de réflexion officiel français le plus clair sur les risques et pistes de régulation de la DeFi.' },
      { id: 'm7-r4', title: 'AMF — Portail officiel Crypto-actifs, PSCA & MiCA', provider: 'Autorité des marchés financiers', type: 'Régulateur', lang: 'FR', duration: '1h', url: 'https://www.amf-france.org/', description: 'Doctrine officielle, formulaires PSCA, listes blanches/noires et guides pédagogiques français.' },
      { id: 'm7-r5', title: 'ESMA — Markets in Crypto-Assets Regulation (MiCA)', provider: 'ESMA (Union Européenne)', type: 'Régulateur', lang: 'EN', duration: '45 min', url: 'https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica', description: 'Standards techniques (RTS/ITS) et rapports européens de suivi de la DeFi.' },
      { id: 'm7-r6', title: 'ADAN — Études & Rapports réglementaires Web3 Europe', provider: 'Association pour le Développement des Actifs Numériques', type: 'Rapports', lang: 'FR', duration: '1h', url: 'https://www.adan.eu/', description: 'Veille de marché française et analyses pratiques sur l\'adoption crypto et MiCA.' }
    ],
    quiz: [
      {
        question: 'Dans le règlement européen MiCA, quelle restriction majeure s\'applique aux émetteurs de stablecoins (EMT et ART) ?',
        options: [
          'L\'interdiction d\'être libellés en euros',
          'L\'interdiction de verser des intérêts liés à la durée de détention du token',
          'L\'interdiction d\'utiliser Ethereum',
          'L\'obligation de fonctionner en Proof-of-Work'
        ],
        correctIndex: 1,
        explanation: 'MiCA interdit aux émetteurs et aux PSCA d\'accorder des intérêts sur les EMT/ART afin d\'éviter la concurrence non régulée avec les dépôts bancaires.'
      },
      {
        question: 'Sous quel texte européen un token représentant une obligation cotée (security token) est-il réglementé ?',
        options: ['MiCA (autres crypto-actifs)', 'MiFID II et le Régime Pilote DLT (UE 2022/858)', 'La directive DAC 8 uniquement', 'Il n\'est soumis à aucune loi'],
        correctIndex: 1,
        explanation: 'Les instruments financiers déjà couverts par MiFID II sont explicitement exclus du champ d\'application de MiCA.'
      },
      {
        question: 'Qu\'impose le règlement européen Travel Rule (TFR) aux PSCA ?',
        options: [
          'De limiter les retraits à 100 € par mois',
          'De transmettre les informations d\'identité sur l\'émetteur/bénéficiaire des transferts crypto et de vérifier la propriété d\'un wallet auto-hébergé au-delà de 1 000 €',
          'D\'interdire définitivement MetaMask et Ledger',
          'De déclarer chaque transaction sur Twitter'
        ],
        correctIndex: 1,
        explanation: 'La Travel Rule transpose aux crypto-actifs les obligations de traçabilité LCB-FT déjà en vigueur pour les virements bancaires.'
      },
      {
        question: 'Dans quel cas un protocole DeFi est-il exclu du champ de MiCA selon son Considérant 22 ?',
        options: [
          'Dès que son code est publié sur GitHub',
          'Uniquement lorsqu\'il est fourni de manière entièrement décentralisée sans aucun intermédiaire',
          'Dès qu\'il utilise un stablecoin',
          'Uniquement s\'il a moins de 100 utilisateurs'
        ],
        correctIndex: 1,
        explanation: 'L\'existence d\'un intermédiaire identifié (front-end commercial, clés admin centralisées, entité contrôlant la gouvernance) fait retomber le service dans le périmètre réglementaire.'
      },
      {
        question: 'Quelle piste majeure le document de réflexion 2023 de l\'ACPR recommande-t-il pour encadrer la DeFi ?',
        options: [
          'Interdire purement l\'accès à Internet',
          'Encadrer les intermédiaires techniques contrôlables (interfaces/front-ends), certifier les smart contracts et renforcer la résilience des blockchains sous-jacentes',
          'Obliger chaque nœud à imprimer un reçu papier',
          'Supprimer le statut PSCA'
        ],
        correctIndex: 1,
        explanation: 'L\'ACPR privilégie une approche graduelle ciblant les points de concentration réels (interfaces, audits/certification, gouvernance).'
      }
    ]
  },

  {
    id: 'm8',
    number: 8,
    title: 'NFT, Web3 et Métavers — Stratégie & Cas d\'usages',
    shortTitle: 'NFT, Web3 & Métavers',
    hours: 6,
    sessions: '2 × 3h',
    dauphineRef: 'Karen Jouve (CEO & Co-founder @Doors3)',
    level: 'Business & Produit',
    category: 'regulation',
    summary: 'Au-delà de la bulle spéculative de 2021, comprendre les fondamentaux techniques (ERC-721, ERC-1155, IPFS, Account Abstraction ERC-4337), les cas d\'usages industriels durables (luxe, passeport produit, billetterie, fidélité, RWA) et conduire un projet Web3 sans friction.',
    objectives: [
      'Retracer l\'évolution Web1 → Web2 → Web3 (propriété numérique vérifiable, identité souveraine ENS/DID).',
      'Comparer les standards techniques ERC-721, ERC-1155, ERC-6551 (Token Bound Accounts) et le stockage IPFS/Arweave.',
      'Concevoir un cas d\'usage Web3/NFT créateur de valeur réelle (CRM/loyauté, anti-contrefaçon, billetterie, gaming).',
      'Anticiper les freins majeurs d\'adoption : UX invisible (ERC-4337), propriété intellectuelle, RGPD et empreinte environnementale.'
    ],
    lessons: [
      {
        id: 'm8-l1',
        title: '8.1 Histoire du Web3, identité souveraine & architecture technique NFT',
        duration: '1h45',
        contentHtml: `
          <p><strong>Évolution du web :</strong> <em>Web1</em> (lecture seule, protocoles ouverts HTTP/SMTP) → <em>Web2</em> (lecture/écriture, mais silos de données et capture de valeur par les plateformes GAFA) → <em>Web3</em> (lecture/écriture/<strong>propriété vérifiable</strong> via des actifs numériques portables et des identités décentralisées).</p>
          <h4>Standards techniques clés</h4>
          <ul>
            <li><strong>ERC-721 (NFT unique)</strong> : chaque token a un <code>tokenId</code> strictement unique et un propriétaire. Idéal pour certificats d'authenticité, immobilier, art, billets nominatifs, noms ENS.</li>
            <li><strong>ERC-1155 (Multi-Token semi-fongible)</strong> : un seul smart contract gère à la fois des objets uniques et des lots fongibles (batch transfers très économes en gas). Standard privilégié en <strong>gaming et CRM/fidélité de masse</strong>.</li>
            <li><strong>ERC-6551 (Token Bound Accounts)</strong> : permet à un NFT lui-même de posséder un portefeuille smart contract (ex. un passeport produit ou un avatar possédant son historique d'entretien et ses récompenses).</li>
            <li><strong>Métadonnées &amp; Stockage</strong> : ne stockez jamais l'image sur un serveur Amazon S3 privé qui peut disparaître ! Utilisez le stockage adressé par contenu <strong>IPFS</strong> (CID immuable) ou permanent (<strong>Arweave</strong>), voire du SVG 100% on-chain.</li>
          </ul>
        `,
        keyTakeaways: [
          'Un NFT est un pointeur de propriété vérifiable on-chain, et non l\'image JPEG elle-même.',
          'Préférer ERC-1155 pour les déploiements CRM/billetterie à grande échelle (coûts de mint réduits).',
          'Toujours vérifier où résident les métadonnées (on-chain/IPFS/Arweave vs URL Web2 mutable).'
        ]
      },
      {
        id: 'm8-l2',
        title: '8.2 Panorama sectoriel des cas d\'usages Web3 à forte valeur ajoutée',
        duration: '2h',
        contentHtml: `
          <p>Le marché a basculé de la spéculation PFP/Métavers 2021 vers des <strong>infrastructures « invisibles » orientées utilité client</strong> :</p>
          <div class="overflow-x-auto my-4">
            <table class="min-w-full">
              <thead><tr><th>Secteur</th><th>Cas d'usage concret</th><th>Valeur métier créée</th><th>Exemple / Référence</th></tr></thead>
              <tbody>
                <tr><td><strong>Luxe &amp; Industrie</strong></td><td>Passeport Numérique Produit (DPP européen)</td><td>Traçabilité anti-contrefaçon, seconde main certifiée, preuve de propriété</td><td>Aura Blockchain Consortium (LVMH, Prada, Cartier)</td></tr>
                <tr><td><strong>Billetterie &amp; Sport</strong></td><td>Billets dynamiques anti-scalping</td><td>Élimination des faux billets, contrôle des reventes &amp; activation fan post-match</td><td>Roland-Garros, UEFA / billetteries L2</td></tr>
                <tr><td><strong>Retail &amp; CRM</strong></td><td>Programmes de fidélité interopérables</td><td>Récompenses transférables, co-création communautaire, zéro cookie tiers</td><td>Loyauté marque (collectibles utilitaires)</td></tr>
                <tr><td><strong>Gaming</strong></td><td>Actifs joueurs portables &amp; économies ouvertes</td><td>Propriété réelle des items rares, marchés secondaires intégrés</td><td>Immutable, Ronin, Arbitrum Gaming</td></tr>
                <tr><td><strong>RWA / Certificats</strong></td><td>Titres de propriété, diplômes, crédits carbone</td><td>Auditabilité instantanée, suppression des doublons documentaires</td><td>Diplômes universitaires on-chain, registres fonciers</td></tr>
              </tbody>
            </table>
          </div>
        `,
        keyTakeaways: [
          'Les meilleurs déploiements Web3 résolvent d\'abord un vrai problème Web2 (fraude billetterie, traçabilité luxe, rétention client) sans imposer de jargon crypto.',
          'Le Passeport Numérique Produit (réglementation européenne ESPR) est un catalyseur majeur pour la traçabilité blockchain industrielle.'
        ]
      },
      {
        id: 'm8-l3',
        title: '8.3 Défis d\'adoption : UX Account Abstraction (ERC-4337), PI & RGPD',
        duration: '2h15',
        contentHtml: `
          <p>Pour toucher des millions d'utilisateurs grand public, 4 obstacles majeurs doivent être traités dès la conception produit :</p>
          <ol>
            <li><strong>Friction UX &amp; Seed Phrases → Account Abstraction (ERC-4337)</strong> : plus besoin d'écrire 24 mots ni d'acheter de l'ETH avant sa première action ! Un <em>Smart Account</em> permet la connexion via FaceID/Passkey (WebAuthn), le sponsoring des frais de gas par la marque (<em>Paymaster</em>), et la récupération sociale.</li>
            <li><strong>Propriété Intellectuelle (PI) &amp; Droit d'auteur</strong> : acheter un NFT <strong>ne transfère jamais automatiquement les droits d'auteur</strong> ou d'exploitation commerciale de l'œuvre sous-jacente (ex. différence entre licences CC0 et licences commerciales restreintes). Un contrat de cession/licence clair est indispensable.</li>
            <li><strong>Conformité RGPD &amp; « Droit à l'oubli »</strong> : une blockchain publique étant immuable, il est <strong>strictement interdit d'y écrire des données personnelles en clair</strong> (nom, email, adresse). Architecture conforme : stocker les PII dans une base off-chain chiffrée et effaçable, et n'ancrer on-chain qu'une preuve/hash anonyme.</li>
            <li><strong>Empreinte environnementale &amp; Image de marque</strong> : depuis Ethereum PoS (<em>The Merge</em>, -99,95% d'énergie) et les Layer 2 (Polygon, Arbitrum, Base, Optimism), l'empreinte carbone d'un mint NFT est comparable à une transaction bancaire classique ou quelques secondes de streaming vidéo.</li>
          </ol>
        `,
        keyTakeaways: [
          'L\'Account Abstraction (ERC-4337 + Paymasters) est la clé du passage à l\'échelle grand public (Web2.5 / Web3 invisible).',
          'Ne jamais inscrire de données personnelles (PII) on-chain : conflit direct avec le RGPD.',
          'Toujours adosser une collection NFT à une licence juridique de propriété intellectuelle explicite.'
        ]
      }
    ],
    lab: {
      title: 'TP 8 — Atelier produit : Co-construire un cas d\'usage Web3 / NFT B2C',
      objective: 'Concevoir un cahier des charges complet d\'un cas d\'usage NFT / Web3 à forte valeur ajoutée (comme le projet de groupe du Module 8 Dauphine-PSL).',
      duration: '1h30',
      language: 'markdown',
      description: 'Choisissez un secteur (Luxe, Sport/Billetterie, Santé, Éducation ou Retail) et complétez les 7 sections du canevas produit ci-dessous.',
      steps: [
        'Formuler la douleur client actuelle (ex. contrefaçon sur la seconde main, fraude billetterie, chute d\'engagement CRM).',
        'Justifier pourquoi la blockchain est réellement nécessaire (et pas une simple base SQL).',
        'Définir le parcours UX « zéro friction » (Passkey/email → Smart Account ERC-4337 + Paymaster gasless).',
        'Spécifier la stack technique : choix réseau (L2 Base/Arbitrum/Polygon), standard (ERC-721 / 1155 / 6551), stockage (IPFS/Arweave).',
        'Vérifier les volets PI, RGPD (aucune donnée personnelle on-chain) et qualification MiCA (collection unique vs fractionnée).'
      ],
      codeSnippet: `# Canevas Projet Web3 / NFT (modèle cabinet conseil Web3)
1. Secteur & Problème métier      : [Douleur chiffrée actuelle]
2. Proposition de valeur & Persona: [Ce que gagne le client final vs la marque]
3. Pourquoi la blockchain ?       : [Interopérabilité / preuve opposable / seconde main]
4. Expérience UX invisible        : [Onboarding email/FaceID, Paymaster gasless, 0 jargon]
5. Architecture technique         : [L2 + ERC-1155/721/6551 + IPFS + pont ERP/CRM]
6. Modèle économique & KPIs       : [Revenus, rétention, coût par mint < 0,01 €, ROI]
7. Conformité PI / RGPD / MiCA    : [Licence d'usage, PII off-chain, unicité non-fongible]`,
      solutionNotes: 'Critère de réussite : si vous retirez les mots "NFT", "blockchain" et "Web3" de votre pitch, la valeur métier pour l\'utilisateur final doit rester immédiatement évidente.'
    },
    resources: [
      { id: 'm8-r1', title: 'Ethereum.org — NFTs & Cas d\'usages', provider: 'Ethereum Foundation', type: 'Doc officielle', lang: 'EN/FR', duration: '45 min', url: 'https://ethereum.org/en/nft/', description: 'Synthèse claire du fonctionnement, des standards et des enjeux énergétiques post-Merge.' },
      { id: 'm8-r2', title: 'Spécification officielle EIP-721 (Non-Fungible Token)', provider: 'Ethereum EIPs', type: 'Standard', lang: 'EN', duration: '30 min', url: 'https://eips.ethereum.org/EIPS/eip-721', description: 'Interface technique exacte du standard NFT fondateur.' },
      { id: 'm8-r3', title: 'Spécification officielle EIP-1155 (Multi-Token Standard)', provider: 'Ethereum EIPs', type: 'Standard', lang: 'EN', duration: '30 min', url: 'https://eips.ethereum.org/EIPS/eip-1155', description: 'Standard semi-fongible pensé pour la scalabilité gaming, billetterie et loyauté.' },
      { id: 'm8-r4', title: 'Spécification officielle ERC-4337 (Account Abstraction)', provider: 'Ethereum EIPs', type: 'Standard', lang: 'EN', duration: '45 min', url: 'https://eips.ethereum.org/EIPS/eip-4337', description: 'Smart accounts, UserOperations, Bundlers et Paymasters pour supprimer la friction UX.' },
      { id: 'm8-r5', title: 'IPFS Documentation — Stockage décentralisé', provider: 'Protocol Labs', type: 'Doc technique', lang: 'EN', duration: '45 min', url: 'https://docs.ipfs.tech/', description: 'Comprendre l\'adressage par contenu (CID) et le pinning des métadonnées.' },
      { id: 'm8-r6', title: 'a16z — State of Crypto Report', provider: 'a16z Crypto', type: 'Rapport annuel', lang: 'EN', duration: '1h', url: 'https://a16zcrypto.com/state-of-crypto/', description: 'Chiffres clés et tendances macro sur l\'adoption Web3, les L2, les stablecoins et l\'IA.' }
    ],
    quiz: [
      {
        question: 'Quel standard Ethereum est le plus adapté pour émettre efficacement 100 000 billets/récompenses identiques + 50 passes VIP uniques dans un seul contrat ?',
        options: ['ERC-20', 'ERC-1155', 'ERC-721 uniquement (un contrat par billet)', 'BIP-39'],
        correctIndex: 1,
        explanation: 'ERC-1155 (multi-token semi-fongible) gère simultanément tokens fongibles et non fongibles dans un contrat unique avec transferts groupés à coût réduit.'
      },
      {
        question: 'Que permet principalement un Paymaster dans l\'Account Abstraction (ERC-4337) ?',
        options: [
          'D\'augmenter le prix du Bitcoin',
          'De sponsoriser les frais de gas pour l\'utilisateur final (ou les régler en stablecoin), rendant l\'UX transparente',
          'De contourner le RGPD',
          'De miner des blocs Proof-of-Work'
        ],
        correctIndex: 1,
        explanation: 'Le Paymaster paie le gas à la place de l\'utilisateur, éliminant la nécessité d\'acheter de la crypto native avant d\'utiliser une application.'
      },
      {
        question: 'Quelle affirmation est vraie concernant le RGPD et les blockchains publiques ?',
        options: [
          'Les blockchains publiques sont exemptées du RGPD',
          'Il ne faut jamais inscrire de données personnelles en clair on-chain ; seule une preuve/hash anonyme doit être ancrée avec les PII off-chain',
          'Un utilisateur peut demander la suppression d\'un bloc Bitcoin miné',
          'IPFS supprime automatiquement les données personnelles au bout de 30 jours'
        ],
        correctIndex: 1,
        explanation: 'L\'immutabilité on-chain étant incompatible avec le droit à l\'effacement, les données personnelles doivent rester dans des bases off-chain chiffrées et supprimables.'
      },
      {
        question: 'Acheter un NFT sur une marketplace transfère-t-il automatiquement les droits de propriété intellectuelle commerciaux de l\'œuvre associée ?',
        options: [
          'Oui, toujours automatiquement dans le monde entier',
          'Non, il faut une licence ou cession contractuelle explicite (ex. CC0 ou licence commerciale dédiée)',
          'Oui, si le NFT est en ERC-721',
          'Seulement si le NFT est stocké sur Arweave'
        ],
        correctIndex: 1,
        explanation: 'Le token prouve un droit de propriété technique sur l\'enregistrement on-chain ; les droits d\'auteur et d\'usage commercial relèvent du contrat juridique attaché.'
      },
      {
        question: 'Que permet le standard ERC-6551 (Token Bound Accounts) ?',
        options: [
          'D\'associer un wallet smart contract à un NFT pour qu\'il puisse lui-même détenir d\'autres tokens, certificats ou historiques',
          'De réduire la taille d\'un bloc Bitcoin',
          'De remplacer SHA-256 par MD5',
          'D\'émettre des stablecoins algorithmiques'
        ],
        correctIndex: 0,
        explanation: 'Chaque NFT devient un conteneur intelligent doté de sa propre adresse Ethereum (idéal pour un carnet d\'entretien numérique d\'un objet de luxe ou un personnage de jeu).'
      }
    ]
  },

  {
    id: 'm9',
    number: 9,
    title: 'Interactions TradFi — DeFi & Centralisation de la DeFi',
    shortTitle: 'TradFi ↔ DeFi & RWA',
    hours: 6,
    sessions: '2 × 3h',
    dauphineRef: 'Elodie Trevillot (Banque Delubac) & Guénolé de Cadoudal (Crédit Agricole CIB)',
    level: 'Institutionnel',
    category: 'regulation',
    summary: 'Comprendre comment les grandes banques d\'investissement intègrent la blockchain et la DeFi (tokenisation RWA, obligations numériques, MNBC de gros, EURCV, ERC-3643, Bâle III), et analyser de manière critique les poches de centralisation réelle de la DeFi.',
    objectives: [
      'Cartographier les cas d\'usages bancaires : règlement atomique T+0 (DvP/PvP), repo intraday, obligations tokenisées et fonds monétaires on-chain.',
      'Maîtriser les briques institutionnelles : Permissioned DeFi, ERC-3643 (T-REX), garde MPC/HSM, KYT et traitement prudentiel Bâle III.',
      'Analyser avec esprit critique « l\'illusion de décentralisation » de la DeFi (rapport BIS) et comparer la résilience CeFi vs DeFi pure.'
    ],
    lessons: [
      {
        id: 'm9-l1',
        title: '9.1 La DeFi et la tokenisation comme nouveau canal pour les banques',
        duration: '2h',
        contentHtml: `
          <p>Les institutions financières traditionnelles (BlackRock, JPMorgan, Société Générale–FORGE, Crédit Agricole CIB, Banque Européenne d'Investissement) s'appuient sur la blockchain pour réduire les coûts de réconciliation post-marché, libérer du collatéral immobilisé et opérer en <strong>24/7 avec règlement atomique T+0</strong>.</p>
          <h4>Grands cas d'usages TradFi × DeFi</h4>
          <ul>
            <li><strong>Obligations numériques (Digital Bonds)</strong> : émissions obligataires natives sur Ethereum public ou blockchains de consortium (BEI, Siemens, SG-FORGE). Automatisation du détachement de coupons et règlement <strong>DvP (Delivery vs Payment)</strong> sans risque de contrepartie.</li>
            <li><strong>Fonds monétaires tokenisés (RWA — Real World Assets)</strong> : bons du Trésor US et fonds monétaires distribués sous forme de tokens ERC-20 (ex. <em>BlackRock BUIDL</em>, <em>Franklin Templeton</em>, <em>Ondo</em>) utilisables comme collatéral productif instantané.</li>
            <li><strong>Stablecoins bancaires régulés &amp; MNBC de gros (Wholesale CBDC)</strong> : <strong>EUR CoinVertible (EURCV)</strong> de SG-FORGE (conforme MiCA) ou jetons de règlement banque centrale expérimentés par la Banque de France et l'Eurosystème pour régler la jambe cash en monnaie banque centrale sans risque de crédit commercial.</li>
            <li><strong>Repo intraday programmé</strong> : opérations de pension livrée d'une durée de quelques heures (ex. JPMorgan Kinexys/Onyx) optimisant la liquidité réglementaire LCR.</li>
          </ul>
        `,
        keyTakeaways: [
          'La tokenisation ne vise pas à "tuer les banques", mais à remplacer des tuyaux post-marché fragmentés (T+2, fichiers batch) par un grand livre unifié 24/7 (T+0 atomique).',
          'Le règlement de la jambe espèces (MNBC de gros ou stablecoin bancaire EMT) est indispensable pour éliminer le risque de règlement interbancaire.'
        ]
      },
      {
        id: 'm9-l2',
        title: '9.2 Briques techniques & conformité : ERC-3643, Custody MPC & Bâle III',
        duration: '2h',
        contentHtml: `
          <p>Les banques ne peuvent pas déposer des fonds clients sur une pool anonyme sans contrôle KYC/LCB-FT. La <strong>Permissioned DeFi</strong> concilie composabilité on-chain et conformité réglementaire :</p>
          <ul>
            <li><strong>Standard ERC-3643 (T-REX)</strong> : standard institutionnel de security tokens intégrant nativement un registre d'identité on-chain (<strong>ONCHAINID</strong>). Un transfert entre deux adresses échoue automatiquement au niveau du smart contract si l'émetteur ou le destinataire n'a pas son attestation KYC/éligibilité valide.</li>
            <li><strong>Garde institutionnelle (Custody)</strong> : ségrégation stricte des clés via <strong>HSM</strong> (Hardware Security Modules) ou <strong>MPC</strong> (Multi-Party Computation : la clé privée n'est jamais reconstituée intégralement en un seul endroit) et politique d'approbation multi-niveaux.</li>
            <li><strong>KYT (Know Your Transaction)</strong> : outils d'analyse blockchain temps réel (Chainalysis, TRM Labs, Elliptic) détectant les liens avec des mixers, sanctions OFAC ou ransomwares.</li>
            <li><strong>Traitement prudentiel Bâle III (BCBS d545)</strong> : distingue le <em>Groupe 1</em> (actifs tokenisés équivalents aux actifs traditionnels et stablecoins strictement encadrés — pondération risque classique + add-on infra) du <em>Groupe 2</em> (crypto-actifs non adossés type BTC/ETH — pondération punitive de <strong>1 250%</strong> si non couverts, plafond strict de détention bancaire à 1-2% des fonds propres Tier 1).</li>
          </ul>
        `,
        keyTakeaways: [
          'ERC-3643 embarque les règles d\'éligibilité KYC directement dans le smart contract, empêchant tout transfert vers un wallet non autorisé.',
          'Les règles prudentielles de Bâle III expliquent pourquoi les banques privilégient les actifs tokenisés Groupe 1 et la fourniture de services de garde/émission plutôt que le portage direct de BTC/ETH.'
        ]
      },
      {
        id: 'm9-l3',
        title: '9.3 La centralisation de la DeFi : mythe vs réalité ("The Decentralisation Illusion")',
        duration: '2h',
        contentHtml: `
          <p>Comme le soulignent la <strong>Banque des Règlements Internationaux (BIS, 2021)</strong> et l'ACPR, de nombreux protocoles estampillés « DeFi » comportent des points de centralisation critiques :</p>
          <ol>
            <li><strong>Couche infrastructure / RPC</strong> : majorité écrasante des wallets dépendant d'Infura, Alchemy ou hébergeurs AWS/Hetzner (une panne ou censure cloud peut paralyser l'accès utilisateur).</li>
            <li><strong>Collatéraux centralisés</strong> : une large part de la TVL DeFi repose sur des stablecoins centralisés (USDC/USDT) dotés d'une fonction <code>blacklist()</code> capable de geler les fonds d'un smart contract ou d'un utilisateur.</li>
            <li><strong>Clés administratives &amp; proxies évolutifs</strong> : de nombreux protocoles restent upgradables par un multisig restreint (ex. 3-sur-5) parfois contrôlé par des insiders.</li>
            <li><strong>Concentration des validateurs &amp; builders MEV</strong> : quelques pools de liquid staking (Lido) et quelques block builders dominent la production des blocs Ethereum.</li>
            <li><strong>Interfaces front-end</strong> : même si un contrat reste immuable, le site web officiel peut être bloqué, piraté (attaque DNS) ou restreint géographiquement.</li>
          </ol>
          <div class="callout-info"><strong>Leçon clé des crises de 2022 :</strong> les faillites retentissantes de 2022 (<strong>FTX, Celsius, BlockFi, Voyager</strong>) étaient toutes des faillites de <strong>CeFi opaque</strong> (mélange des fonds clients, levier caché). Pendant ce temps, les protocoles DeFi transparents (<strong>Aave, Uniswap, Compound, MakerDAO</strong>) ont liquidé automatiquement leurs positions sans défaut systémique ni renflouement public !</div>
        `,
        keyTakeaways: [
          'La décentralisation n\'est pas binaire mais un spectre continu à auditer sur chaque couche (protocole, collatéral, gouvernance, RPC, front-end).',
          'En 2022, la transparence on-chain de la DeFi pure a prouvé sa supériorité opérationnelle face à l\'opacité bilantielle de la CeFi.'
        ]
      }
    ],
    lab: {
      title: 'TP 9 — Étude de cas CIB : Architecture d\'une obligation tokenisée de 50 M€',
      objective: 'Concevoir l\'architecture cible complète (métier, technique, règlement, conformité, Bâle III) pour une banque d\'investissement souhaitant émettre et distribuer une obligation numérique de 50 M€.',
      duration: '1h30',
      language: 'markdown',
      description: 'Positionnez-vous comme architecte Digital Assets d\'une grande banque (type Crédit Agricole CIB / SG-FORGE) et rédigez la note de cadrage en 7 points.',
      steps: [
        'Choisir l\'infrastructure blockchain (Ethereum public vs L2 permissionnée vs consortium) et justifier les compromis confidentialité / liquidité / Bâle III.',
        'Sélectionner le standard de tokenisation (ERC-3643 T-REX / ONCHAINID) et définir les règles de transfert KYC intégrées.',
        'Choisir le mécanisme de règlement de la jambe cash (DvP T+0 via MNBC de gros Banque de France vs stablecoin bancaire régulé EURCV).',
        'Définir la solution de garde institutionnelle (MPC/HSM, ségrégation, plan de reprise) et la grille de contrôle KYT.',
        'Identifier le traitement prudentiel Bâle III (Groupe 1 vs Groupe 2) et le cadre réglementaire applicable (Régime Pilote DLT / Loi française sur le registre partagé).'
      ],
      codeSnippet: `# Architecture cible — Obligation Numérique 50 M€ (échéance 3 ans, coupon 3,6%)
- Émetteur & Cadre juridique : Droit français (Ordonnance 2017 DEEP / Régime Pilote DLT)
- Couche Blockchain          : Ethereum Mainnet (standard ouvert, résilience maximale)
- Standard Smart Contract    : ERC-3643 (T-REX) + registre ONCHAINID (transferts whitelistés)
- Jambe Cash (règlement DvP) : EUR CoinVertible (EMT bancaire) ou jeton MNBC de gros BdF
- Custody & Signatures       : Vault institutionnel MPC/HSM multi-approbations + audit SOC2
- Sécurité & Risque          : 2 audits indépendants + pauses d'urgence gouvernées par le Registrar
- Traitement Bâle III        : Groupe 1a (obligation tokenisée équivalente à une obligation classique)`,
      solutionNotes: 'La vraie valeur ajoutée d\'une émission numérique ne se limite pas à la primaire : elle réside dans l\'automatisation du coupon, la transparence du registre et la possibilité future d\'utiliser cette obligation comme collatéral intraday instantané (repo).'
    },
    resources: [
      { id: 'm9-r1', title: 'BIS Quarterly Review — DeFi risks and the decentralisation illusion', provider: 'Bank for International Settlements (BIS)', type: 'Rapport PDF', lang: 'EN', duration: '1h', url: 'https://www.bis.org/publ/qtrpdf/r_qt2112b.htm', description: 'L\'étude de référence des banques centrales disséquant les points de centralisation cachés de la DeFi.' },
      { id: 'm9-r2', title: 'BIS / CPMI — Rapports sur la Tokénisation & MNBC', provider: 'BIS CPMI', type: 'Rapports', lang: 'EN', duration: '1h', url: 'https://www.bis.org/cpmi/publ/d225.pdf', description: 'Travaux internationaux de référence sur l\'interopérabilité des actifs tokenisés et les monnaies de banque centrale.' },
      { id: 'm9-r3', title: 'Banque de France — Finance numérique, MNBC de gros & innovations', provider: 'Banque de France', type: 'Institutionnel', lang: 'FR', duration: '1h', url: 'https://www.banque-france.fr/', description: 'Résultats des expérimentations françaises de règlement interbancaire tokenisé.' },
      { id: 'm9-r4', title: 'Société Générale – FORGE (Framework CAST & EURCV)', provider: 'SG-FORGE', type: 'Cas réel', lang: 'EN/FR', duration: '45 min', url: 'https://www.sgforge.com/', description: 'Modèle européen de référence pour les obligations numériques et stablecoins bancaires conformes MiCA.' },
      { id: 'm9-r5', title: 'ERC-3643 (T-REX) — Standard des Security Tokens régulés', provider: 'ERC-3643 Association', type: 'Standard', lang: 'EN', duration: '45 min', url: 'https://www.erc3643.org/', description: 'Spécification technique complète pour intégrer KYC/AML et règles de conformité dans les tokens institutionnels.' },
      { id: 'm9-r6', title: 'Comité de Bâle (BCBS d545) — Traitement prudentiel crypto-actifs', provider: 'BIS / BCBS', type: 'Norme bancaire', lang: 'EN', duration: '1h', url: 'https://www.bis.org/bcbs/publ/d545.htm', description: 'Règles de pondération en capital des expositions bancaires Groupe 1 et Groupe 2.' },
      { id: 'm9-r7', title: 'RWA.xyz — Données en direct des actifs réels tokenisés', provider: 'RWA.xyz', type: 'Data Live', lang: 'EN', duration: 'Exploration', url: 'https://app.rwa.xyz/', description: 'Suivez en temps réel l\'adoption des Treasuries tokenisés, obligations et crédits privés on-chain.' }
    ],
    quiz: [
      {
        question: 'Que désigne le règlement DvP (Delivery versus Payment) permis par la tokenisation ?',
        options: [
          'Un paiement différé de 30 jours',
          'L\'échange atomique et simultané du titre financier (Delivery) contre la jambe cash (Payment) dans une même transaction',
          'Une taxe sur les transactions bancaires',
          'Un type de portefeuille matériel'
        ],
        correctIndex: 1,
        explanation: 'Le DvP atomique T+0 élimine le risque de principal (livrer le titre sans jamais recevoir les espèces) et libère du collatéral immobilisé.'
      },
      {
        question: 'Quelle fonctionnalité distingue le standard institutionnel ERC-3643 (T-REX) d\'un ERC-20 standard ?',
        options: [
          'Il rend les transactions totalement anonymes',
          'Il vérifie automatiquement l\'identité/éligibilité KYC (ONCHAINID) des adresses directement dans le smart contract avant tout transfert',
          'Il fonctionne sans frais de gas sur Bitcoin',
          'Il interdit toute émission obligataire'
        ],
        correctIndex: 1,
        explanation: 'En intégrant la conformité au niveau du token lui-même, seuls les investisseurs autorisés peuvent détenir ou recevoir le titre financier.'
      },
      {
        question: 'Selon la norme Bâle III (BCBS), comment sont traitées les crypto-monnaies non adossées de Groupe 2b (ex. BTC, ETH) ?',
        options: [
          'Pondération de risque de 0% comme la dette souveraine',
          'Pondération très punitive (1 250%) avec un plafond strict d\'exposition au bilan bancaire',
          'Exemptées de tout suivi prudentiel',
          'Considérées comme des dépôts clients garantis'
        ],
        correctIndex: 1,
        explanation: 'Une pondération de 1 250% équivaut à couvrir intégralement 1 € d\'exposition par 1 € de fonds propres (si ratio min. 8%), freinant le portage spéculatif direct par les banques.'
      },
      {
        question: 'Quel constat central tire le rapport de la BIS ("DeFi risks and the decentralisation illusion") ?',
        options: [
          'La DeFi n\'a absolument aucun point de centralisation',
          'La gouvernance par tokens concentrés, les stablecoins centralisés et l\'infrastructure RPC créent des poches de centralisation et de risque systémique',
          'Seules les banques centrales utilisent Solidity',
          'Les flash loans sont impossibles sur Ethereum'
        ],
        correctIndex: 1,
        explanation: 'La décentralisation est souvent incomplète dans les faits : il convient d\'analyser la concentration à chaque couche du stack.'
      },
      {
        question: 'Quelle différence majeure est apparue lors de la crise crypto de 2022 entre la CeFi (FTX, Celsius) et la DeFi pure (Aave, Uniswap) ?',
        options: [
          'Aave et Uniswap ont gelé tous les retraits clients pendant 2 ans',
          'Les acteurs CeFi opaques ont fait faillite sur fond de détournements/levier caché, tandis que les protocoles DeFi transparents ont continué à fonctionner et liquider automatiquement',
          'FTX était un smart contract immuable open-source',
          'Aucune différence n\'a été constatée'
        ],
        correctIndex: 1,
        explanation: 'Le code transparent et le sur-collatéral algorithmique ont permis à la DeFi pure de traverser la crise sans faillite bilantielle.'
      }
    ]
  },

  {
    id: 'm10',
    number: 10,
    title: 'Les enjeux fiscaux des crypto-actifs (Particuliers & Entreprises)',
    shortTitle: 'Fiscalité Crypto FR & Pro',
    hours: 3,
    sessions: '1 × 3h',
    dauphineRef: 'Jérôme Labrousse & Marie Hallopeau (Forvis Mazars Avocats)',
    level: 'Fiscal & Comptable',
    category: 'regulation',
    summary: 'Maîtriser intégralement l\'imposition française des particuliers (CGI Art. 150 VH bis, PFU 30%, transactions Web3 complexes, formulaires 2086/2042C/3916-bis), la directive européenne DAC 8, la fiscalité comparée internationale et le régime comptable/fiscal des entreprises (ANC 2018-07, IS, TVA).',
    objectives: [
      'Appliquer sans erreur la formule officielle de calcul de la plus-value globale (Art. 150 VH bis CGI) et mettre à jour le PTA résiduel.',
      'Identifier le traitement fiscal délicat des opérations Web3 (staking, lending, airdrops, mining, NFT, LP) et remplir 2086 / 3916-bis.',
      'Comparer les grands régimes fiscaux internationaux (France, Allemagne, Portugal, Suisse, USA, EAU) et anticiper DAC 8.',
      'Maîtriser les règles comptables et fiscales françaises des entreprises Web3 émettant ou détenant des jetons (ANC 2018-07, IS, TVA).'
    ],
    lessons: [
      {
        id: 'm10-l1',
        title: '10.1 Fiscalité française des particuliers (Art. 150 VH bis CGI)',
        duration: '1h',
        contentHtml: `
          <p>Issu de la loi PACTE (2019) et commenté par le BOFiP, l'article <strong>150 VH bis du CGI</strong> régit les plus-values occasionnelles des particuliers résidents fiscaux français :</p>
          <ul>
            <li><strong>Fait générateur d'impôt</strong> : uniquement la <strong>cession contre monnaie fiat</strong> (€, $, £...) ou l'<strong>achat d'un bien ou service</strong>. Les échanges <strong>crypto ↔ crypto (y compris vers un stablecoin comme USDC/USDT) sont fiscalement neutres</strong> (sursis d'imposition tant qu'on reste dans le périmètre des actifs numériques).</li>
            <li><strong>Seuil d'exonération</strong> : si la somme totale des cessions imposables de l'année civile est <strong>≤ 305 €</strong>, les plus-values sont exonérées (mais la cession reste à déclarer).</li>
            <li><strong>Taux d'imposition</strong> : par défaut le <strong>PFU à 30%</strong> (12,8% IR + 17,2% prélèvements sociaux), ou sur option globale irrévocable pour l'année le <strong>barème progressif de l'IR</strong> (+ 17,2% PS) si la TMI est favorable. Les moins-values ne s'imputent que sur les plus-values de la même année (pas de report sur 10 ans !).</li>
            <li><strong>Activité habituelle / professionnelle (réforme 2023)</strong> : appréciée selon des critères qualitatifs (outils professionnels, effet de levier, conditions analogues à un pro) plutôt que le seul volume → bascule en <strong>BNC</strong> (art. 92 CGI).</li>
          </ul>
          <h4>Formule officielle de calcul de la plus-value globale</h4>
          <p class="formula-block">\\[\\text{PV} = \\text{PC} - \\left(\\text{PTA} \\times \\frac{\\text{PC}}{\\text{VGP}}\\right)\\]</p>
          <p>Avec : <strong>PC</strong> = Prix de cession net des frais ; <strong>PTA</strong> = Prix Total d'Acquisition net de la somme des fractions de capital déjà déduites lors des cessions antérieures ; <strong>VGP</strong> = Valeur Globale du Portefeuille (tous actifs numériques cumulés, tous wallets/exchanges confondus) juste avant la cession.</p>
          <div class="callout-info"><strong>Note :</strong> vérifiez immédiatement vos propres calculs avec le <strong>Simulateur Fiscal 150 VH bis</strong> dans l'onglet <em>Labo DeFi</em> !</div>
        `,
        keyTakeaways: [
          'En France, vendre du BTC vers de l\'USDC ne déclenche PAS d\'impôt — mais acheter une baguette ou un billet d\'avion en BTC déclenche un fait générateur !',
          'Il faut valoriser l\'intégralité de son portefeuille crypto mondial à chaque cession imposable.',
          'Les moins-values crypto d\'une année sont perdues au 31 décembre (aucun report inter-annuel).'
        ]
      },
      {
        id: 'm10-l2',
        title: '10.2 Opérations Web3 particulières, déclarations (2086 / 3916-bis) & DAC 8',
        duration: '1h',
        contentHtml: `
          <h4>Traitement fiscal des opérations Web3 complexes (points de vigilance)</h4>
          <ul>
            <li><strong>Minage</strong> : imposé en <strong>BNC</strong> dès la réception des récompenses (valeur en € au jour d'encaissement). Ce montant entre ensuite dans le PTA.</li>
            <li><strong>Staking / Lending / Liquidity Mining</strong> : zone encore partiellement débattue doctrinalement (risque de qualification en BNC dès la perception si activité active, vs intégration au prix d'acquisition nul/calculé lors de la cession 150 VH bis). La règle d'or face à un contrôle fiscal est la <strong>traçabilité complète et cohérente</strong> de chaque transaction.</li>
            <li><strong>NFTs</strong> : distinction cruciale selon la nature sous-jacente — actif numérique pur (150 VH bis), œuvre d'art / objet de collection (régime métaux précieux / objets d'art), ou bien meuble incorporel (régime 150 UA).</li>
            <li><strong>Hacks &amp; pertes</strong> : ne constituent pas automatiquement une moins-value déductible immédiatement, mais réduisent mécaniquement la VGP lors des cessions ultérieures (conserver toutes preuves : txhash, plainte, communiqué du protocole).</li>
          </ul>
          <h4>Obligations déclaratives &amp; échange automatique européen DAC 8</h4>
          <ul>
            <li><strong>Annexe 2086</strong> : détail chronologique de toutes les cessions imposables de l'année.</li>
            <li><strong>Formulaire 2042 C</strong> : report du solde global de plus ou moins-value (cases 3AN / 3BN).</li>
            <li><strong>Formulaire 3916-bis</strong> : déclaration obligatoire de <strong>tous les comptes d'actifs numériques ouverts/détenus/clos auprès d'entités étrangères</strong> (Binance, Kraken, Coinbase, etc.). Amende de <strong>750 € par compte non déclaré</strong> (1 500 € si valeur &gt; 50 000 €). Les wallets purement auto-hébergés (Ledger/MetaMask sans dépositaire tiers) sont en principe exclus, sauf évolution doctrinale.</li>
            <li><strong>Directive européenne DAC 8 (UE 2023/2226)</strong> : applicable dès le 1er janvier 2026 — impose aux PSCA européens et mondiaux servant des résidents UE la déclaration et l'<strong>échange automatique de données fiscales</strong> entre administrations !</li>
          </ul>
        `,
        keyTakeaways: [
          'Même sans aucune vente en euros (0 € de PV), oublier de déclarer un compte étranger sur le 3916-bis coûte 750 € à 1 500 € par compte.',
          'Avec DAC 8 (dès 2026), l\'administration fiscale reçoit automatiquement les données des plateformes régulées.'
        ]
      },
      {
        id: 'm10-l3',
        title: '10.3 Fiscalité internationale comparée & Entreprises Web3 (ANC 2018-07)',
        duration: '1h',
        contentHtml: `
          <h4>Comparatif rapide des particuliers à l'international (à titre indicatif)</h4>
          <div class="overflow-x-auto my-4">
            <table class="min-w-full">
              <thead><tr><th>Pays</th><th>Crypto → Crypto</th><th>Plus-value long terme</th><th>Point d'attention</th></tr></thead>
              <tbody>
                <tr><td><strong>France</strong></td><td>Neutre (sursis)</td><td>PFU 30% (IR+PS)</td><td>Formulaire 3916-bis, pas de report MV</td></tr>
                <tr><td><strong>Allemagne</strong></td><td>Taxable si &lt; 1 an</td><td><strong>0% après 1 an</strong> de détention</td><td>Tenue FIFO stricte par actif</td></tr>
                <tr><td><strong>Portugal</strong></td><td>Neutre</td><td><strong>0% après 365 jours</strong> (28% si &lt; 1 an)</td><td>Réforme 2023, exceptions paradis fiscaux</td></tr>
                <tr><td><strong>Suisse</strong></td><td>Exonéré (privé)</td><td>0% en gain en capital privé</td><td>Impôt sur la fortune + staking imposé en revenu</td></tr>
                <tr><td><strong>États-Unis (IRS)</strong></td><td><strong>Taxable à chaque swap</strong></td><td>15%–20% (+ frais d'État)</td><td>Reporting 1099-DA, traçabilité par lot</td></tr>
                <tr><td><strong>Émirats (EAU)</strong></td><td>0%</td><td>0% impôt revenu perso</td><td>Critères de résidence stricte, vérifier Exit Tax FR</td></tr>
              </tbody>
            </table>
          </div>
          <h4>Fiscalité &amp; Comptabilité des entreprises en France (Règlement ANC n° 2018-07)</h4>
          <ul>
            <li><strong>Émission de jetons (ICO / Token Generation Event)</strong> : le produit de vente est comptabilisé différemment selon les droits attachés au token : <em>dette financière</em> (remboursable), <em>produit constaté d'avance</em> (PCA — jeton donnant droit à un service futur à délivrer), ou <em>produit immédiat</em>. L'analyse <strong>TVA</strong> suit la qualification de bon à usage unique / multiple ou prestation de service.</li>
            <li><strong>Détention en trésorerie d'entreprise</strong> : les crypto-actifs ne sont pas des devises fiat. Ils sont inscrits en <em>immobilisations incorporelles</em> (détention durable) ou en <em>jetons détenus / compte 52</em> (placement court terme). Les variations latentes (gains/pertes) à la clôture font l'objet d'un suivi fiscal/provision selon le compte choisi, et les <strong>plus-values réalisées sont imposées à l'IS</strong> (taux normal 25%).</li>
          </ul>
          <p class="text-xs italic text-slate-500">Avertissement pédagogique : ce cours synthétise les principes généraux à fin éducative et ne remplace pas un conseil juridique ou fiscal personnalisé auprès d'un avocat fiscaliste ou expert-comptable (Forvis Mazars, ORWL, etc.).</p>
        `,
        keyTakeaways: [
          'Un swap crypto-crypto est neutre en France mais taxable aux États-Unis (IRS) !',
          'En entreprise française, la comptabilisation et l\'IS dépendent directement du règlement ANC n° 2018-07 et de l\'intention de détention.',
          'Tout départ fiscal hors de France doit anticiper les règles de résidence (article 4B CGI) et l\'Exit Tax éventuelle.'
        ]
      }
    ],
    lab: {
      title: 'TP 10 — Exercice complet chiffré Article 150 VH bis (2 cessions successives)',
      objective: 'Calculer manuellement la plus-value imposable, le PFU dû et surtout le recalcul du Prix Total d\'Acquisition (PTA) net après une première cession.',
      duration: '45 min',
      language: 'python',
      description: 'Vérifiez vos calculs sur 2 cessions en euros sur la même année fiscale, puis testez d\'autres scénarios dans le Simulateur Fiscal de l\'onglet Labo DeFi.',
      steps: [
        'Janvier : achat de crypto pour un PTA initial de 10 000 € (frais inclus).',
        'Avril (Cession 1) : le portefeuille global (VGP1) vaut 25 000 €. Vous vendez 5 000 € en euros (frais de cession 50 € → PC1 = 4 950 €). Calculer PV1 et le NOUVEAU PTA résiduel.',
        'Novembre (Cession 2) : le marché baisse, le portefeuille restant (VGP2) vaut 12 000 €. Vous vendez 6 000 € en euros (net de frais). Calculer PV2, la somme nette des PV/MV de l\'année et le PFU à 30%.'
      ],
      codeSnippet: `# Vérification exacte de 2 cessions successives — CGI Art. 150 VH bis
pta = 10_000.0

# Cession 1 (Avril) : PC1 = 4 950 €, VGP1 = 25 000 €
pc1, vgp1 = 4_950.0, 25_000.0
fraction1 = pta * (pc1 / vgp1)
pv1 = pc1 - fraction1
pta = pta - fraction1  # Mise à jour obligatoire du PTA résiduel !
print(f"Cession 1 : fraction capital = {fraction1:,.2f} € | PV1 = {pv1:,.2f} € | Nouveau PTA = {pta:,.2f} €")

# Cession 2 (Novembre) : PC2 = 6 000 €, VGP2 = 12 000 €
pc2, vgp2 = 6_000.0, 12_000.0
fraction2 = pta * (pc2 / vgp2)
pv2 = pc2 - fraction2
pta = pta - fraction2
print(f"Cession 2 : fraction capital = {fraction2:,.2f} € | PV2 = {pv2:,.2f} € | Nouveau PTA = {pta:,.2f} €")

total_pv = pv1 + pv2
pfu = max(0.0, total_pv * 0.30)
print(f"\\nSolde annuel net = {total_pv:,.2f} € | Impôt PFU (30%) = {pfu:,.2f} €")`,
      solutionNotes: 'Attention au piège fréquent : ne pas utiliser le PTA initial de 10 000 € à la deuxième cession ! Après déduction de 1 980 € en avril, le PTA résiduel tombe à 8 020 €. Ainsi PV1 = +2 970 €, PV2 = +1 990 €, soit un total net imposable de +4 960 € et un PFU de 1 488 € (dont 634,88 € d\'IR et 853,12 € de PS).'
    },
    resources: [
      { id: 'm10-r1', title: 'BOFiP Officiel — Régime fiscal des actifs numériques (PVBMC-30-10)', provider: 'impots.gouv.fr', type: 'Doctrine officielle', lang: 'FR', duration: '1h', url: 'https://bofip.impots.gouv.fr/bofip/11235-PGP.html', description: 'Champ d\'application, distinction particulier / professionnel et exonération des échanges crypto-crypto.' },
      { id: 'm10-r2', title: 'BOFiP Officiel — Calcul & obligations déclaratives (PVBMC-30-20)', provider: 'impots.gouv.fr', type: 'Doctrine officielle', lang: 'FR', duration: '45 min', url: 'https://bofip.impots.gouv.fr/bofip/11236-PGP.html', description: 'Détermination exacte du PTA, VGP, prix de cession et formulaires 2086 / 2042 C.' },
      { id: 'm10-r3', title: 'Légifrance — Texte intégral Article 150 VH bis du CGI', provider: 'Légifrance', type: 'Loi', lang: 'FR', duration: '30 min', url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037985745/', description: 'Source légale primaire régissant les cessions occasionnelles d\'actifs numériques en France.' },
      { id: 'm10-r4', title: 'Directive européenne DAC 8 (UE 2023/2226) — Échange fiscal', provider: 'EUR-Lex', type: 'Texte légal', lang: 'FR', duration: '45 min', url: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A32023L2226', description: 'Cadre européen d\'échange automatique d\'informations fiscales sur les crypto-actifs (applicable 2026).' },
      { id: 'm10-r5', title: 'Autorité des Normes Comptables — Règlement ANC n° 2018-07', provider: 'ANC (gouv.fr)', type: 'Norme comptable', lang: 'FR', duration: '45 min', url: 'https://www.anc.gouv.fr/', description: 'Référentiel français officiel de comptabilisation des ICO et jetons détenus par les entreprises.' },
      { id: 'm10-r6', title: 'Waltio — Guides & Livre Blanc Fiscalité Crypto (Gratuit)', provider: 'Waltio × ORWL Avocats', type: 'Guide pratique', lang: 'FR', duration: '1h30', url: 'https://waltio.com/fr/', description: 'La référence pédagogique française accessible gratuitement sur la fiscalité DeFi, NFT, staking et déclaration 3916-bis.' }
    ],
    quiz: [
      {
        question: 'En France (régime particulier Art. 150 VH bis CGI), quelle opération constitue un fait générateur d\'impôt immédiat ?',
        options: [
          'Un échange BTC → ETH sur Uniswap',
          'Une conversion ETH → USDC (stablecoin) sur Kraken',
          'La vente d\'ETH contre des euros ou l\'achat d\'un bien/service payé directement en crypto',
          'Le transfert de son propre wallet Ledger vers son compte Kraken'
        ],
        correctIndex: 2,
        explanation: 'Les échanges crypto-crypto (stablecoins inclus) et transferts entre ses propres comptes sont neutres fiscalement. Seules la sortie en fiat et la consommation de biens/services déclenchent l\'impôt.'
      },
      {
        question: 'Quel est le montant du seuil annuel de cessions imposables en dessous duquel les plus-values crypto d\'un particulier français sont exonérées ?',
        options: ['305 €', '1 500 €', '5 000 €', '10 000 €'],
        correctIndex: 0,
        explanation: 'Sous 305 € de total de cessions sur l\'année civile, aucune imposition n\'est due (même s\'il reste conseillé de déclarer).'
      },
      {
        question: 'Quel formulaire sert spécifiquement à déclarer ses comptes d\'actifs numériques ouverts auprès de plateformes situées à l\'étranger ?',
        options: ['Formulaire 2044', 'Formulaire 3916-bis', 'Formulaire 2074', 'Formulaire CERFA 12345'],
        correctIndex: 1,
        explanation: 'Le 3916-bis est obligatoire chaque année même sans cession ; l\'oubli est sanctionné par 750 € par compte (1 500 € si le solde dépasse 50 000 €).'
      },
      {
        question: 'Que se passe-t-il en France si un particulier réalise une moins-value nette sur ses cessions crypto sur une année fiscale ?',
        options: [
          'Elle se déduit de son salaire imposable',
          'Elle se reporte pendant 10 ans sur les futures plus-values crypto',
          'Elle s\'impute uniquement sur les plus-values crypto de la même année civile et ne se reporte pas sur les années suivantes',
          'Elle donne droit à un crédit d\'impôt de 30%'
        ],
        correctIndex: 2,
        explanation: 'Contrairement aux moins-values boursières (reportables 10 ans), les moins-values sur actifs numériques ne sont pas reportables.'
      },
      {
        question: 'Quel est l\'objet principal de la directive européenne DAC 8 (UE 2023/2226) applicable dès 2026 ?',
        options: [
          'Supprimer le PFU en France',
          'Instaurer la déclaration et l\'échange automatique d\'informations fiscales sur les transactions crypto entre administrations européennes',
          'Imposer la Proof-of-Stake à Bitcoin',
          'Créer un stablecoin public européen'
        ],
        correctIndex: 1,
        explanation: 'DAC 8 transpose le cadre CARF de l\'OCDE dans l\'UE afin de donner aux administrations fiscales une visibilité automatique sur les opérations des résidents européens.'
      },
      {
        question: 'Quel règlement français définit la comptabilisation des émissions (ICO) et détentions de jetons par les entreprises ?',
        options: ['Règlement ANC n° 2018-07', 'Loi Alur', 'Bâle I', 'Directive Solvabilité II'],
        correctIndex: 0,
        explanation: 'L\'Autorité des Normes Comptables a publié dès 2018 le règlement ANC n° 2018-07 précisant les règles comptables pour les émetteurs et détenteurs corporate de jetons.'
      }
    ]
  }
];
