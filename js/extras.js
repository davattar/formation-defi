// Données complémentaires : Planning 12 semaines, Flashcards 3D & Guide Whitepaper V1
window.DEFI_EXTRAS = {
  programMeta: {
    title: 'Certificat Blockchain & Finance Décentralisée — Édition Libre (100% Gratuit)',
    referenceTitle: 'Certificat Blockchain et finance décentralisée (DeFi) — Dauphine Executive Education & Institut Louis Bachelier',
    referenceUrl: 'https://executive-education.dauphine.psl.eu/formations/certificat/finance-decentralisee/programme',
    referencePrice: '6 000 €',
    totalHours: 54,
    durationLabel: '3 mois (12 semaines)',
    paceLabel: '~4,5h à 6h / semaine'
  },

  planning: [
    { week: 1, moduleId: 'm1', phase: 'Fondamentaux', hours: '5h', title: 'S1 — Cryptographie, Double Dépense & Bitcoin Whitepaper', tasks: ['Lire Leçons 1.1 & 1.2 + schémas SHA-256 / Merkle', 'Compléter la démo interactive d\'Anders Brownworth', 'Visionner MIT 15.S12 Séances 1 à 3'] },
    { week: 2, moduleId: 'm1', phase: 'Fondamentaux', hours: '5h', title: 'S2 — Consensus, Trilemme & Blockchain Stack (+ M2 intro)', tasks: ['Lire Leçons 1.3 & 1.4 + Whitepaper Bitcoin (9 pages)', 'Valider le Quiz Module 1 (score ≥ 80%)', 'Démarrer Mastering Bitcoin chapitres 1–3'] },
    { week: 3, moduleId: 'm2', phase: 'Technique BTC', hours: '5h', title: 'S3 — Bitcoin UTXO, Wallets HD & Bitcoin Script en Python', tasks: ['Lire Leçons 2.1, 2.2 & 2.3', 'Exécuter et modifier le script TP 2 Python (P2PKH)', 'Explorer Learn Me A Bitcoin (transactions brutes)'] },
    { week: 4, moduleId: 'm2', phase: 'Technique BTC', hours: '5h', title: 'S4 — Lightning Network & HTLC + Démarrage Staking (M3)', tasks: ['Lire Leçon 2.4 + tester la fonction HTLC en Python', 'Valider le Quiz Module 2 (≥ 80%)', 'Lire Leçon 3.1 (architecture PoS Ethereum)'] },
    { week: 5, moduleId: 'm3', phase: 'Infra & Startup', hours: '5h', title: 'S5 — Staking, EigenLayer, Stablecoins & Startup Web3', tasks: ['Lire Leçons 3.2, 3.3 & 3.4', 'Réaliser le TP 3 (comparateur rendement net Solo vs Lido)', 'Explorer DefiLlama (parts de marché LST & stablecoins) + Quiz M3'] },
    { week: 6, moduleId: 'm4', phase: 'Solidity & EVM', hours: '5h', title: 'S6 — Architecture EVM, Gas EIP-1559 & Bases Solidity', tasks: ['Lire Leçons 4.1 & 4.2', 'Démarrer Cyfrin Updraft (Solidity 101) ou CryptoZombies', 'Explorer Ethernaut niveaux 1–3 (sécurité)'] },
    { week: 7, moduleId: 'm4', phase: 'Solidity & EVM', hours: '5h', title: 'S7 — Déployer Enchère & Mini-AMM sur Remix / Foundry', tasks: ['Lire Leçons 4.3 & 4.4', 'Déployer et tester DecentralizedAuction & SimpleAMM (TP 4)', 'Valider le Quiz Module 4 (≥ 80%)'] },
    { week: 8, moduleId: 'm5', phase: 'Tokenomics', hours: '4h', title: 'S8 — Économie des tokens, Incitations & Gouvernance DAO', tasks: ['Lire Leçons 5.1, 5.2 & 5.3', 'Completer la grille d\'audit Tokenomics (TP 5) sur un vrai protocole', 'Valider le Quiz Module 5 + lire intro TE Fundamentals'] },
    { week: 9, moduleId: 'm6', phase: 'Cœur DeFi (Quant)', hours: '6h', title: 'S9 — DEX, AMM (IL/LVR), Liquidité concentrée & Lending', tasks: ['Lire Leçons 6.1 & 6.2 + manipuler les simulateurs Labo DeFi', 'Regarder Berkeley DeFi MOOC (lectures DEX & Lending)', 'Résoudre les Exercices A, B et C du TP 6'] },
    { week: 10, moduleId: 'm6', phase: 'Cœur DeFi (Quant)', hours: '5h', title: 'S10 — Dérivés, Options & Krach Terra/UST + Réglementation (M7)', tasks: ['Lire Leçons 6.3 & 6.4 + lire papier Fabian Schär (2021)', 'Valider le Quiz Module 6 (8 questions quant)', 'Lire Module 7 (MiCA, PSCA, papier ACPR DeFi) + TP 7 + Quiz M7'] },
    { week: 11, moduleId: 'm9', phase: 'Web3, TradFi & Fiscalité', hours: '6h', title: 'S11 — NFT/Web3 (M8), TradFi↔DeFi (M9) & Fiscalité FR (M10)', tasks: ['Lire Modules 8 & 9 (ERC-4337, RWA, ERC-3643, BIS illusion) + Quiz M8/M9', 'Lire Module 10 (150 VH bis, 3916-bis, DAC 8, ANC 2018-07) + TP 10', 'Tester le Simulateur Fiscal dans le Labo DeFi + Quiz M10'] },
    { week: 12, moduleId: 'm10', phase: 'Certification Finale', hours: '6h', title: 'S12 — Flashcards, Examen Blanc & Whitepaper V1', tasks: ['Réviser les 48 flashcards jusqu\'à > 85% "Acquis"', 'Réussir l\'Examen Blanc 25 questions (objectif ≥ 80/100)', 'Rédiger et exporter votre Whitepaper V1 (.md) dans l\'onglet dédié !'] }
  ],

  flashcards: [
    // Module 1
    { id: 'fc1', module: 'm1', q: 'Que résout le consensus de Nakamoto (Bitcoin 2008) ?', a: 'La version ouverte (permissionless) du problème des généraux byzantins et de la double dépense sans tiers de confiance, grâce au PoW et aux incitations économiques.' },
    { id: 'fc2', module: 'm1', q: 'Quel est le coût pour trouver une collision sur SHA-256 ?', a: 'Environ 2^128 opérations (paradoxe des anniversaires), soit physiquement infaisable avec toute l\'énergie mondiale.' },
    { id: 'fc3', module: 'm1', q: 'Quelle est la complexité d\'une preuve d\'inclusion dans un arbre de Merkle de N transactions ?', a: 'O(log2 N). Pour 1 024 transactions, seulement 10 empreintes suffisent.' },
    { id: 'fc4', module: 'm1', q: 'Citez les 3 sommets du Trilemme de la Blockchain (Vitalik Buterin).', a: 'Décentralisation, Sécurité et Scalabilité. Les architectures modulaires (L1 + L2 Rollups + DA) cherchent à dépasser ce compromis.' },
    { id: 'fc5', module: 'm1', q: 'Différence clé entre Optimistic Rollup et ZK-Rollup ?', a: 'Optimistic : présume valide + preuves de fraude (délai retrait ~7j). ZK : prouve mathématiquement la validité de chaque lot (SNARK/STARK), finalité rapide.' },
    // Module 2
    { id: 'fc6', module: 'm2', q: 'Qu\'est-ce qu\'un UTXO sur Bitcoin ?', a: 'Unspent Transaction Output : une sortie de transaction non dépensée, consommée intégralement lors d\'une future dépense (modèle billet de banque, pas de compte/solde).' },
    { id: 'fc7', module: 'm2', q: 'Comment se calculent les frais d\'une transaction Bitcoin ?', a: 'Implicitement : Frais = Somme(Inputs) − Somme(Outputs). Il n\'y a pas de champ "fee".' },
    { id: 'fc8', module: 'm2', q: 'Que fait BIP-39 / BIP-32 / BIP-84 ?', a: 'BIP-39 : phrase mnémonique 12/24 mots. BIP-32 : dérivation arborescente HD. BIP-84 : chemin standard Native SegWit (bc1q...).' },
    { id: 'fc9', module: 'm2', q: 'Pourquoi Bitcoin Script est-il non Turing-complet ?', a: 'Pour interdire les boucles infinies et garantir un temps d\'exécution strictement borné sur chaque nœud (protection anti-DoS).' },
    { id: 'fc10', module: 'm2', q: 'Quel problème critique SegWit (BIP-141) a-t-il résolu pour Lightning ?', a: 'La malléabilité du txid en sortant la signature dans le witness (indispensable pour pré-signer des transactions d\'engagement).' },
    { id: 'fc11', module: 'm2', q: 'Que signifie HTLC sur le Lightning Network ?', a: 'Hashed TimeLock Contract : paiement conditionné à la révélation d\'un secret R (SHA256(R)=H) avant un délai T, permettant des paiements multi-sauts atomiques.' },
    // Module 3
    { id: 'fc12', module: 'm3', q: 'Quels deux logiciels forment un nœud validateur Ethereum post-Merge ?', a: 'Un client d\'exécution (Geth, Nethermind, Reth) et un client de consensus (Lighthouse, Prysm, Teku, Nimbus).' },
    { id: 'fc13', module: 'm3', q: 'Quelle est la différence entre une pénalité hors-ligne et un slashing sur Ethereum ?', a: 'Pénalité hors-ligne : légère perte (~gain manqué). Slashing : sanction sévère + expulsion en cas de faute prouvable (double signature).' },
    { id: 'fc14', module: 'm3', q: 'Différence technique entre stETH et wstETH / rETH ?', a: 'stETH est rebasing (quantité évolue chaque jour). wstETH et rETH sont value-accruing (solde fixe, taux de change croissant), préférés en DeFi et comptabilité.' },
    { id: 'fc15', module: 'm3', q: 'Quel est le principe d\'EigenLayer (Restaking) ?', a: 'Réutiliser des ETH déjà stakés (ou LST) pour sécuriser des services tiers (AVS) contre du rendement additionnel… et des risques de slashing empilés.' },
    { id: 'fc16', module: 'm3', q: 'Quel est le standard de sécurité trésorerie pour une startup Web3 ?', a: 'Smart contract multisig (ex. Safe 3-sur-5) + hardware wallets répartis + runway fiat 18-24 mois + audits avant mainnet.' },
    // Module 4
    { id: 'fc17', module: 'm4', q: 'EOA vs Contract Account sur Ethereum ?', a: 'EOA : contrôlé par clé privée, initie les transactions. Contract Account : gouverné par du bytecode EVM + Storage persistant, réagit aux appels.' },
    { id: 'fc18', module: 'm4', q: 'Classez du moins cher au plus cher en Gas : Storage, Calldata, Memory, Stack.', a: 'Stack < Calldata < Memory < Storage persistant (SSTORE neuf = 20 000 gas).' },
    { id: 'fc19', module: 'm4', q: 'Qu\'est-ce que le pattern CEI (Checks-Effects-Interactions) ?', a: 'Vérifier les conditions, mettre à jour l\'état interne (soldes), PUIS exécuter tout appel externe. Bloque la majorité des attaques par Reentrancy.' },
    { id: 'fc20', module: 'm4', q: 'Pourquoi utiliser Pull-over-Push dans un contrat d\'enchère ?', a: 'Pour éviter qu\'un contrat enchérisseur malveillant rejetant l\'ETH ne bloque toute l\'enchère (attaque DoS).' },
    { id: 'fc21', module: 'm4', q: 'Que devient la Base Fee EIP-1559 ?', a: 'Elle est brûlée définitivement (réduisant l\'offre ETH), tandis que le Priority Fee (tip) est versé au validateur.' },
    { id: 'fc22', module: 'm4', q: 'À quoi sert le standard ERC-4626 ?', a: 'Standardiser les coffres de rendement tokenisés (deposit, withdraw, convertToShares) pour assurer une composabilité universelle en DeFi.' },
    // Module 5
    { id: 'fc23', module: 'm5', q: 'Market Cap vs FDV (Fully Diluted Valuation) ?', a: 'Market Cap = prix × offre en circulation. FDV = prix × offre maximale. Un gros écart signale une dilution future importante via les unlocks.' },
    { id: 'fc24', module: 'm5', q: 'Qu\'est-ce que le modèle veToken (Curve veCRV) ?', a: 'Verrouiller un token liquide sur une durée choisie pour obtenir un jeton de gouvernance non transférable donnant un pouvoir de vote et des boosts de rendement.' },
    { id: 'fc25', module: 'm5', q: 'Comment empêcher une attaque de gouvernance DAO par Flash Loan ?', a: 'Mesurer le pouvoir de vote à un bloc passé (snapshot historique via ERC20Votes.getPastVotes) et imposer un Timelock.' },
    { id: 'fc26', module: 'm5', q: 'Qu\'est-ce que le Real Yield en tokenomics ?', a: 'Des rendements financés par des frais réels payés par les utilisateurs du protocole, et non par une émission inflationniste de tokens.' },
    // Module 6
    { id: 'fc27', module: 'm6', q: 'Formule de l\'invariant Constant Product et de l\'Impermanent Loss ?', a: 'Invariant : x·y = k. Impermanent Loss : IL(r) = (2√r / (1+r)) − 1 (soit −5,72% pour ×2 et −20,00% pour ×4).' },
    { id: 'fc28', module: 'm6', q: 'Qu\'est-ce que le LVR (Loss-Versus-Rebalancing) ?', a: 'La perte continue subie par les LPs d\'AMM à cause des arbitragistes informés exploitant un prix on-chain en retard sur le marché externe.' },
    { id: 'fc29', module: 'm6', q: 'Price Impact vs Slippage dans un swap ?', a: 'Price Impact = dégradation liée à la taille de votre ordre dans la pool. Slippage = dérive additionnelle entre soumission et exécution (autres txs/MEV).' },
    { id: 'fc30', module: 'm6', q: 'Formule du Health Factor (HF) sur Aave ?', a: 'HF = Σ(Collatéral_i × Seuil_Liquidation_i) / Dette. Sous 1,00, la position devient immédiatement liquidable.' },
    { id: 'fc31', module: 'm6', q: 'Qu\'est-ce qu\'un Flash Loan ?', a: 'Un emprunt sans collatéral qui doit être remboursé (+ frais) dans la même transaction EVM atomique, sinon tout est annulé (revert).' },
    { id: 'fc32', module: 'm6', q: 'À quoi sert la courbe de taux coudée (kink) en lending DeFi ?', a: 'Faire grimper fortement les taux au-delà du taux d\'utilisation optimal (~80-90%) pour inciter aux remboursements et éviter l\'illiquidité.' },
    { id: 'fc33', module: 'm6', q: 'Comment un contrat perpétuel reste-t-il ancré au prix spot ?', a: 'Via le Funding Rate : si le perp est au-dessus du spot, les longs paient périodiquement les shorts (et inversement).' },
    { id: 'fc34', module: 'm6', q: 'Pourquoi Terra/UST s\'est-il effondré en mai 2022 ?', a: 'Parce que son collatéral (LUNA) était purement endogène : la baisse de confiance a provoqué une émission hyperinflationniste de LUNA et une spirale de la mort.' },
    // Module 7
    { id: 'fc35', module: 'm7', q: 'Quelles sont les 3 catégories de crypto-actifs sous MiCA (UE 2023/1114) ?', a: 'EMT (adossé 1 monnaie fiat), ART (panier d\'actifs), et autres crypto-actifs (utility, etc.). Les titres financiers relèvent de MiFID II.' },
    { id: 'fc36', module: 'm7', q: 'Que dit MiCA sur la rémunération (intérêts) des stablecoins EMT/ART ?', a: 'Elle est strictement interdite par les émetteurs et les PSCA.' },
    { id: 'fc37', module: 'm7', q: 'Quel est le sens du Considérant 22 de MiCA pour la DeFi ?', a: 'Les services fournis "de manière entièrement décentralisée sans intermédiaire" sont hors MiCA — mais un front-end commercial ou des clés admin peuvent entraîner une requalification.' },
    { id: 'fc38', module: 'm7', q: 'Qu\'est-ce que la Travel Rule (TFR UE 2023/1113) ?', a: 'Obligation de transmettre les données d\'identité entre PSCA pour tout transfert crypto et de vérifier la propriété des wallets auto-hébergés au-delà de 1 000 €.' },
    // Module 8
    { id: 'fc39', module: 'm8', q: 'ERC-721 vs ERC-1155 ?', a: 'ERC-721 : un contrat pour des NFT strictement uniques. ERC-1155 : multi-token semi-fongible gérant objets uniques et lots fongibles à faible gas.' },
    { id: 'fc40', module: 'm8', q: 'Qu\'apporte l\'Account Abstraction (ERC-4337) ?', a: 'Des Smart Accounts offrant connexion FaceID/Passkey, récupération sociale et paiement/sponsoring du gas par un Paymaster.' },
    { id: 'fc41', module: 'm8', q: 'Comment concilier NFT / Blockchain publique et RGPD ?', a: 'Ne jamais écrire de données personnelles (PII) en clair on-chain : stocker les PII off-chain (chiffrées/effaçables) et n\'ancrer qu\'un hash anonyme.' },
    // Module 9
    { id: 'fc42', module: 'm9', q: 'Qu\'est-ce que le règlement DvP atomique T+0 ?', a: 'Delivery versus Payment : transfert simultané et irrévocable du titre financier et du cash dans une même transaction (zéro risque de contrepartie).' },
    { id: 'fc43', module: 'm9', q: 'À quoi sert le standard ERC-3643 (T-REX) ?', a: 'Standard de security tokens intégrant une identité KYC on-chain (ONCHAINID) bloquant tout transfert vers une adresse non autorisée.' },
    { id: 'fc44', module: 'm9', q: 'Quel est le principal enseignement du rapport BIS "DeFi risks and the decentralisation illusion" ?', a: 'Beaucoup de protocoles DeFi restent concentrés via leurs stablecoins centralisés, RPC (Infura/Alchemy), multisigs admin et validation MEV.' },
    // Module 10
    { id: 'fc45', module: 'm10', q: 'Formule de calcul de la plus-value crypto particulier en France (Art. 150 VH bis CGI) ?', a: 'PV = PC − (PTA × PC / VGP). Échanges crypto-crypto neutres, seuil exonération 305 €/an, PFU 30%.' },
    { id: 'fc46', module: 'm10', q: 'À quoi servent les formulaires fiscaux 2086, 2042 C et 3916-bis ?', a: '2086 : détail des cessions. 2042 C : report de la PV/MV globale. 3916-bis : déclaration des comptes crypto étrangers (amende 750–1 500 €).' },
    { id: 'fc47', module: 'm10', q: 'Que change la directive européenne DAC 8 dès 2026 ?', a: 'Échange automatique des données fiscales crypto entre plateformes (PSCA) et administrations fiscales de l\'Union Européenne.' },
    { id: 'fc48', module: 'm10', q: 'Quel texte comptable encadre l\'émission (ICO) et la détention de jetons en entreprise en France ?', a: 'Le règlement ANC n° 2018-07 (distinction dette / produit constaté d\'avance / produit immédiat, et détention immo incorporelle vs jetons détenus).' }
  ],

  whitepaperPresets: [
    {
      id: 'wp-treasury',
      title: 'Protocole RWA / Trésorerie Entreprise Tokenisée (MiCA-Ready)',
      pitch: 'Plateforme institutionnelle permettant à des PME/ETI européennes de placer leur trésorerie excédentaire dans des Bons du Trésor tokenisés (ERC-3643) avec règlement DvP en EURCV et liquidité secondaire instantanée.'
    },
    {
      id: 'wp-lending',
      title: 'Protocole de Crédit DeFi sous-collatéralisé pour Fintechs',
      pitch: 'Architecture inspirée d\'Atlendis et Morpho Blue combinant vaults isolés de liquidité stablecoin, notation de crédit off-chain (zero-knowledge proofs) et conformité KYC/KYB.'
    },
    {
      id: 'wp-amm',
      title: 'AMM Dynamique Anti-LVR sur Layer 2',
      pitch: 'Teneur de marché automatisé intégrant un spread adaptatif guidé par oracle (inspiré de Swaap / Uniswap v4 Hooks) afin de protéger les fournisseurs de liquidité contre la sélection adverse.'
    }
  ],

  whitepaperSections: [
    { key: 'execSummary', title: '1. Executive Summary & Problème adressé', placeholder: 'Quelle inefficiency financière ou opérationnelle résolvez-vous en 5 phrases claires ?' },
    { key: 'stackChoice', title: '2. Architecture Technique & Blockchain Stack', placeholder: 'L1/L2 retenu, standards ERC (20/721/3643/4626), oracles, hébergement RPC & interopérabilité...' },
    { key: 'smartContracts', title: '3. Mécanique des Smart Contracts & Invariants', placeholder: 'Contrats Core vs Periphery, fonctions critiques, formules mathématiques / invariants clés...' },
    { key: 'tokenomics', title: '4. Tokenomics & Alignement d\'incitations', placeholder: 'Un token est-il nécessaire ? Taxonomie, supply, cliff/vesting, capture de valeur (Real Yield)...' },
    { key: 'governance', title: '5. Gouvernance & Décentralisation progressive', placeholder: 'Multisig Safe, Timelock, Snapshot / On-chain Governor, Security Council, trajectoire de décentralisation...' },
    { key: 'security', title: '6. Analyse des Risques & Sécurité', placeholder: 'Reentrancy, oracle manipulation, bad debt, de-peg stablecoin, audits, bug bounty Immunefi...' },
    { key: 'regulation', title: '7. Conformité Réglementaire (MiCA / DLT / LCB-FT)', placeholder: 'Qualification du jeton (EMT/ART/Utility/MiFID II), agrément PSCA requis, Travel Rule TFR, RGPD...' },
    { key: 'taxAccounting', title: '8. Structuration Juridique, Fiscale & Comptable', placeholder: 'SAS vs Fondation, ANC 2018-07, TVA, impôt des utilisateurs (150 VH bis / DAC 8)...' },
    { key: 'tradfiBridge', title: '9. Modèle Économique & Go-To-Market (TradFi ↔ DeFi)', placeholder: 'Sources de revenus, clients cibles, intégration bancaire / fiat on-ramp, KPIs à 12 et 24 mois...' },
    { key: 'roadmap', title: '10. Roadmap Technique & Financière (18 mois)', placeholder: 'MVP testnet → Audit → Mainnet privé → Open Mainnet → Internationalisation...' }
  ],

  whitepaperRubric: [
    { id: 'crit-tech', label: 'Architecture technique & choix L1/L2/Standards cohérents', max: 20 },
    { id: 'crit-defi', label: 'Rigueur financière & modélisation économique / AMM / risque', max: 25 },
    { id: 'crit-sec', label: 'Sécurité smart contracts, oracles & plan d\'audit', max: 15 },
    { id: 'crit-reg', label: 'Conformité MiCA / Régime Pilote / LCB-FT / RGPD', max: 20 },
    { id: 'crit-tax', label: 'Structuration fiscale, comptable (ANC 2018-07) & clarté exécutive', max: 20 }
  ]
};
