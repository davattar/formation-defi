// Modules 1 à 5 — Formation Finance Décentralisée (DeFi) 100% Gratuite
// Équivalent pédagogique du Certificat Blockchain & DeFi — Dauphine-PSL (54h / 6 000 € -> 0 €)
window.DEFI_MODULES_1_5 = [
  {
    id: 'm1',
    number: 1,
    title: 'Les bases du Web 3 — Les principes de la blockchain',
    shortTitle: 'Bases Web3 & Blockchain',
    hours: 6,
    sessions: '2 × 3h',
    dauphineRef: 'Jean-David Benichou (Président @Via.io)',
    level: 'Fondamental',
    category: 'tech',
    summary: 'Comprendre en profondeur les fondations cryptographiques, réseaux et algorithmiques qui permettent à des acteurs qui ne se font pas confiance de partager un registre immuable, résistant à la censure et vérifiable par tous.',
    objectives: [
      'Formaliser le problème de la double dépense et des généraux byzantins.',
      'Maîtriser les primitives cryptographiques clés : hachage SHA-256 / Keccak-256, signatures ECDSA secp256k1 et arbres de Merkle.',
      'Comparer rigoureusement Proof-of-Work (PoW), Proof-of-Stake (PoS) et consensus BFT/PBFT face au trilemme de la blockchain.',
      'Cartographier le Blockchain Stack complet : L0, L1, L2 (Optimistic & ZK-Rollups), Consensus, Assets, Applications, Oracles et Intégration.'
    ],
    lessons: [
      {
        id: 'm1-l1',
        title: '1.1 Double dépense, généraux byzantins & registre distribué',
        duration: '1h15',
        contentHtml: `
          <p class="lead">Toute monnaie numérique fait face à une difficulté structurelle absente du cash physique : une donnée informatique se copie à coût nul. Avant Bitcoin (2008), empêcher la <strong>double dépense</strong> exigeait systématiquement un tiers de confiance centralisé (banque, chambre de compensation, PayPal) tenant un grand livre privé.</p>
          <h4>Le problème des généraux byzantins (Lamport, Shostak, Pease — 1982)</h4>
          <p>Dans un réseau distribué asynchrone où des nœuds peuvent tomber en panne ou agir de façon malveillante (<em>fautes byzantines</em>), comment parvenir à un consensus sur l'état exact d'un registre sans arbitre central ? Les algorithmes BFT classiques (comme PBFT) tolèrent jusqu'à \\(f < n/3\\) nœuds malveillants, mais nécessitent de connaître à l'avance la liste fermée des participants (modèle <em>permissionné</em>) et souffrent d'une complexité de communication en \\(O(n^2)\\).</p>
          <p><strong>La rupture de Satoshi Nakamoto (2008)</strong> consiste à combiner cryptographie asymétrique, horodatage chaîné, réseau pair-à-pair ouvert (<em>permissionless</em>) et incitation économique (Preuve de Travail + récompense de bloc) pour atteindre un <strong>consensus probabiliste dit de Nakamoto</strong>, résistant aux attaques Sybil (création d'identités fictives gratuites).</p>
          <h4>Propriétés cardinales d'une blockchain publique</h4>
          <ul>
            <li><strong>Immutabilité</strong> : modifier une transaction passée impose de recalculer l'intégralité du travail cryptographique de tous les blocs suivants.</li>
            <li><strong>Résistance à la censure</strong> : aucun acteur unique ne peut bloquer une transaction valide payant les frais de réseau.</li>
            <li><strong>Vérifiabilité publique (Auditabilité)</strong> : n'importe quel nœud complet peut rejouer l'historique depuis le bloc genèse sans demander la permission.</li>
            <li><strong>Composabilité</strong> : sur les plateformes programmables, chaque protocole est une brique logicielle ouverte réutilisable par les autres (<em>Money Legos</em>).</li>
          </ul>
          <div class="overflow-x-auto my-4">
            <table class="min-w-full">
              <thead><tr><th>Critère</th><th>Base de données classique</th><th>DLT Permissionnée (Consortium)</th><th>Blockchain Publique (L1)</th></tr></thead>
              <tbody>
                <tr><td><strong>Gouvernance</strong></td><td>Administrateur unique</td><td>Membres identifiés / consortium</td><td>Ouverte (code + communauté + nœuds)</td></tr>
                <tr><td><strong>Résistance Sybil</strong></td><td>Contrôle d'accès IAM</td><td>Certificats KYC / PKI</td><td>PoW (énergie) ou PoS (capital)</td></tr>
                <tr><td><strong>Débit (TPS)</strong></td><td>10 000 – 100 000+</td><td>1 000 – 5 000</td><td>~7 (BTC), ~15-30 (ETH L1), 1 000+ (L2/Solana)</td></tr>
                <tr><td><strong>Finalité</strong></td><td>Instantanée</td><td>Déterministe (quelques ms/s)</td><td>Probabiliste (BTC) ou économique (ETH Casper)</td></tr>
                <tr><td><strong>Cas d'usage type</strong></td><td>CRM, ERP, paiement interne</td><td>Hyperledger, Corda, règlements interbancaires</td><td>Monnaie neutre, DeFi mondiale, RWA ouverts</td></tr>
              </tbody>
            </table>
          </div>
        `,
        keyTakeaways: [
          'Une blockchain est une base de données répliquée, ajout-seul (append-only) et gouvernée par un mécanisme économique anti-Sybil.',
          'Le consensus de Nakamoto résout la version ouverte (permissionless) du problème des généraux byzantins.',
          'On ne déploie pas une blockchain lorsqu\'un tiers de confiance unique est déjà accepté par toutes les parties.'
        ]
      },
      {
        id: 'm1-l2',
        title: '1.2 Cryptographie appliquée : hachage, signatures ECDSA & arbres de Merkle',
        duration: '1h30',
        contentHtml: `
          <p>La sécurité d'une blockchain repose sur trois briques mathématiques éprouvées. Aucun chiffrement n'est nécessaire pour le registre lui-même (les données sont publiques) : on utilise des <strong>fonctions de hachage</strong> et des <strong>signatures numériques</strong>.</p>
          <h4>1. Fonctions de hachage cryptographiques (SHA-256 &amp; Keccak-256)</h4>
          <p>Une fonction \\(H : \\{0,1\\}^* \\rightarrow \\{0,1\\}^{256}\\) transforme une entrée de taille arbitraire en une empreinte fixe de 256 bits (64 caractères hexadécimaux). Bitcoin utilise <code>SHA-256</code> (double SHA-256 pour les blocs), Ethereum utilise <code>Keccak-256</code>.</p>
          <ul>
            <li><strong>Déterministe &amp; rapide à calculer</strong>, mais <strong>sens unique</strong> (résistance à la pré-image : impossible de retrouver \\(x\\) depuis \\(H(x)\\)).</li>
            <li><strong>Résistance aux collisions</strong> : trouver \\(x \\neq y\\) tels que \\(H(x) = H(y)\\) requiert \\(\\sim 2^{128}\\) opérations (paradoxe des anniversaires), soit physiquement impossible.</li>
            <li><strong>Effet avalanche</strong> : inverser 1 seul bit de l'entrée modifie statistiquement ~50% des bits de sortie.</li>
          </ul>
          <h4>2. Cryptographie asymétrique &amp; signatures ECDSA / Schnorr (secp256k1)</h4>
          <p>Bitcoin et Ethereum s'appuient sur la courbe elliptique <code>secp256k1</code> définie par \\(y^2 = x^3 + 7 \\pmod{p}\\) avec un nombre premier de 256 bits \\(p = 2^{256} - 2^{32} - 977\\).</p>
          <ul>
            <li><strong>Clé privée \\(k\\)</strong> : un entier aléatoire secrètement généré dans \\([1, n-1]\\). <em>Not your keys, not your coins.</em></li>
            <li><strong>Clé publique \\(K = k \\cdot G\\)</strong> : multiplication scalaire du point générateur \\(G\\). Facile à calculer dans un sens, intractable à inverser (problème du logarithme discret sur courbe elliptique — ECDLP).</li>
            <li><strong>Signature \\((r, s)\\)</strong> : prouve la possession de \\(k\\) pour un message (transaction) \\(m\\) donné, <strong>sans jamais révéler \\(k\\)</strong>.</li>
            <li><strong>Signatures Schnorr (Taproot / BIP-340)</strong> : permettent l'agrégation linéaire de clés et de signatures (un multisig 3-sur-5 devient indistinguable d'une signature simple on-chain, réduisant les frais et renforçant la confidentialité).</li>
          </ul>
          <h4>3. Arbres de Merkle &amp; preuves d'inclusion</h4>
          <p>Un bloc contient des milliers de transactions. En hachant les transactions par paires de façon récursive jusqu'à une racine unique appelée <strong>Merkle Root</strong> (stockée dans l'en-tête du bloc de 80 octets sur Bitcoin), un client léger (SPV) peut vérifier qu'une transaction fait partie d'un bloc contenant \\(N\\) transactions avec seulement \\(\\log_2(N)\\) empreintes au lieu de télécharger le bloc entier. Pour \\(N = 4096\\), \\(\\log_2(4096) = 12\\) hashes suffisent (~384 octets).</p>
        `,
        keyTakeaways: [
          'SHA-256 (Bitcoin) et Keccak-256 (Ethereum) assurent l\'intégrité des blocs et le chaînage inviolable.',
          'La clé publique dérive de la clé privée via secp256k1 (ECDSA ou Schnorr) : signer prouve l\'autorisation sans divulguer le secret.',
          'Les arbres de Merkle rendent les preuves d\'inclusion logarithmiques O(log N), base des light clients et des airdrops.'
        ]
      },
      {
        id: 'm1-l3',
        title: '1.3 Réseaux P2P, mécanismes de consensus & trilemme',
        duration: '1h30',
        contentHtml: `
          <h4>Architecture réseau pair-à-pair (P2P) &amp; mempool</h4>
          <p>Lorsqu'un utilisateur signe une transaction, son wallet la diffuse via un nœud RPC à un réseau maillé (<em>gossip protocol</em>). Chaque nœud vérifie localement les règles de consensus (syntaxe, signatures, solde disponible, nonce/UTXO non dépensé), stocke la transaction valide dans sa <strong>mempool</strong> (salle d'attente), puis la relaie à ses pairs. Il n'existe ni serveur DNS central ni « API officielle » du réseau.</p>
          <h4>Comparatif approfondi des mécanismes de consensus</h4>
          <div class="overflow-x-auto my-4">
            <table class="min-w-full">
              <thead><tr><th>Mécanisme</th><th>Ressource rare</th><th>Finalité</th><th>Avantages clés</th><th>Limites / Risques</th></tr></thead>
              <tbody>
                <tr><td><strong>PoW</strong> (Bitcoin)</td><td>Électricité + ASIC</td><td>Probabiliste (~6 blocs / 60 min)</td><td>Simplicité maximale, sécurité thermodynamique prouvée, distribution initiale neutre</td><td>Forte consommation électrique, faible débit L1</td></tr>
                <tr><td><strong>PoS</strong> (Ethereum)</td><td>Capital staké (ETH)</td><td>Économique (2 epochs ≈ 12,8 min)</td><td>-99,95% d'énergie, pénalité explicite (<em>slashing</em>), sécurité quantifiable</td><td>Risque de concentration (LST), complexité protocolaire</td></tr>
                <tr><td><strong>BFT / Tendermint</strong> (Cosmos)</td><td>Capital délégué</td><td>Instantanée (1 bloc)</td><td>Finalité rapide, adapté aux app-chains</td><td>Nombre limité de validateurs (souvent 100–200)</td></tr>
                <tr><td><strong>PoH + PoS</strong> (Solana)</td><td>Capital + horloge crypto + GPU</td><td>Optimiste (~0,4 s)</td><td>Très haut débit, frais sub-centime</td><td>Coût matériel élevé des validateurs, risque de congestion</td></tr>
              </tbody>
            </table>
          </div>
          <h4>Le Trilemme de la Blockchain (Vitalik Buterin)</h4>
          <p>Une blockchain monolithique a du mal à maximiser simultanément trois propriétés : <strong>Décentralisation</strong> (coût minimal pour faire tourner un nœud complet), <strong>Sécurité</strong> (coût prohibitif d'une attaque 51% ou de censure) et <strong>Scalabilité</strong> (nombre élevé de transactions par seconde et faible latence). Pour dépasser cette limite, l'écosystème Ethereum a adopté une <strong>architecture modulaire</strong> (<em>rollup-centric roadmap</em>) séparant exécution, règlement, consensus et disponibilité des données (DA).</p>
        `,
        keyTakeaways: [
          'La mempool est le lieu de formation du marché des frais (et de la MEV).',
          'PoW ancre la sécurité dans la physique (énergie) ; PoS l\'ancre dans le capital avec des pénalités algorithmiques (slashing).',
          'Le trilemme explique pourquoi la scalabilité de masse passe par des couches modulaires (L2 Rollups, sharding DA).'
        ]
      },
      {
        id: 'm1-l4',
        title: '1.4 Le Blockchain Stack complet (du matériel à l\'intégration bancaire)',
        duration: '1h45',
        contentHtml: `
          <p>Pour analyser professionnellement un projet crypto ou concevoir une architecture institutionnelle, il faut situer chaque composant dans le <strong>Blockchain Stack</strong> — directement repris du référentiel Dauphine-PSL et du cadre académique de Fabian Schär (2021) :</p>
          <ol>
            <li><strong>Couche 0 — Réseau &amp; Interopérabilité</strong> : protocoles TCP/P2P, câbles/relais Fibre, protocoles de messagerie inter-chaînes (IBC, LayerZero, Chainlink CCIP).</li>
            <li><strong>Couche 1 — Règlement &amp; Consensus (Settlement)</strong> : Bitcoin, Ethereum, Solana, Avalanche. Fournit l'horodatage mondial, la sécurité finale et la couche de disponibilité des données (DA : Ethereum EIP-4844 blobs, Celestia, EigenDA).</li>
            <li><strong>Couche 2 — Exécution / Scaling (Rollups)</strong> :
              <ul>
                <li><em>Optimistic Rollups</em> (Arbitrum, Optimism, Base) : présument la validité des lots exécutés hors chaîne, fenêtre de contestation de 7 jours (<em>fraud proofs</em>).</li>
                <li><em>ZK-Rollups</em> (Starknet, zkSync, Scroll, Linea) : génèrent une preuve cryptographique de validité (SNARK/STARK) vérifiable instantanément sur L1.</li>
              </ul>
            </li>
            <li><strong>Couche Assets — Standards de jetons</strong> : fongibles (ERC-20), non fongibles (ERC-721), semi-fongibles (ERC-1155), coffres de rendement (ERC-4626), actifs régulés (ERC-3643).</li>
            <li><strong>Couche Protocole / Application (DeFi &amp; Web3)</strong> : DEX (Uniswap, Curve), Lending (Aave, Morpho), Stablecoins (Sky/Maker, Circle), Dérivés (Hyperliquid, Derive), DAOs.</li>
            <li><strong>Couche Oracles &amp; Middleware</strong> : injection sécurisée de données hors-chaîne (prix Chainlink/Pyth), indexation (The Graph), automatisation (Gelato).</li>
            <li><strong>Couche Agrégation, Wallets &amp; Intégration</strong> : agrégateurs de liquidité (1inch, CoW Swap), wallets MPC/Hardware/Account Abstraction (MetaMask, Ledger, Safe, Privy), connecteurs ERP/Core Banking, conformité KYT (Chainalysis, TRM Labs) et passerelles fiat (SEPA/PSCA).</li>
          </ol>
          <div class="callout-info"><strong>Grille de lecture stratégique :</strong> Lorsqu'un investisseur ou une banque évalue une opportunité Web3, la première question est toujours : <em>à quelle couche du stack la valeur économique et le risque réglementaire se concentrent-ils ?</em></div>
        `,
        keyTakeaways: [
          'Distinguer Optimistic Rollups (preuve de fraude, délai 7j) et ZK-Rollups (preuve mathématique de validité, finalité rapide).',
          'Les couches supérieures (Applications) héritent de la sécurité des couches inférieures (Settlement L1) mais introduisent un risque smart contract et oracle.',
          'Les oracles (Chainlink, Pyth) sont indispensables à la DeFi mais constituent un point de dépendance externe critique.'
        ]
      }
    ],
    lab: {
      title: 'TP 1 — Visualiser hachage, minage, chaînage et attaque 51%',
      objective: 'Reproduire de manière visuelle et concrète le fonctionnement interne d\'une blockchain distribuée et lire le whitepaper fondateur de Bitcoin avec une grille d\'analyse d\'ingénieur.',
      duration: '1h15',
      language: 'markdown',
      description: 'Utilisez la démo interactive gratuite d\'Anders Brownworth puis parcourez les sections 1 à 8 du whitepaper Bitcoin pour relier chaque équation au comportement concret des blocs.',
      steps: [
        'Ouvrir la démo Hash : taper une phrase, changer une seule lettre ou un espace, observer l\'effet avalanche intégral sur les 64 caractères hexadécimaux SHA-256.',
        'Ouvrir l\'onglet Blockchain : miner le bloc 1 à 5 (difficulty = 4 zéros initiaux), puis modifier une donnée dans le bloc 2. Constater que les blocs 2, 3, 4 et 5 deviennent invalides en cascade.',
        'Ouvrir l\'onglet Distributed : modifier une transaction chez le Pair B sans le re-miner, puis comparer avec le consensus majoritaire des Pairs A et C.',
        'Ouvrir l\'onglet Coinbase & Signatures : créer une paire clé privée / clé publique, signer une transaction, altérer le montant d\'un centime et vérifier l\'échec de validation.',
        'Lire le Bitcoin Whitepaper (9 pages) en répondant par écrit : pourquoi la probabilité qu\'un attaquant rattrape la chaîne honnête décroît-elle exponentiellement avec le nombre de confirmations z lorsque q < p ?'
      ],
      codeSnippet: `# Vérification rapide SHA-256 & minage PoW minimal en Python 3 (à lancer localement)
import hashlib, time

def mine_block(data: str, difficulty_zeros: int = 4):
    prefix = "0" * difficulty_zeros
    nonce = 0
    t0 = time.time()
    while True:
        payload = f"{data}|{nonce}".encode("utf-8")
        digest = hashlib.sha256(payload).hexdigest()
        if digest.startswith(prefix):
            return nonce, digest, round(time.time() - t0, 3)
        nonce += 1

nonce, h, elapsed = mine_block("Alice->Bob:1.5BTC|prev:0000ab", difficulty_zeros=5)
print(f"Bloc miné ! nonce={nonce}, hash={h}, temps={elapsed}s")`,
      solutionNotes: 'Points clés attendus : chaque zéro hexadécimal ajouté multiplie en moyenne le temps de recherche par 16 (4 bits). Dans le whitepaper (section 11), la probabilité d\'une double dépense réussie avec 30% de hashrate (q=0.3) tombe sous 0,1% dès z=24 confirmations et sous 1,8% à z=6 (et < 0,05% pour q=0.1 à z=6).'
    },
    resources: [
      { id: 'm1-r1', title: 'MIT 15.S12 — Blockchain and Money (Cours complet + slides)', provider: 'MIT OpenCourseWare (Gary Gensler)', type: 'Cours Univ.', lang: 'EN', duration: '24 séances', url: 'https://ocw.mit.edu/courses/15-s12-blockchain-and-money-fall-2018/', description: 'La référence mondiale de niveau MBA sur la monnaie, le ledger, la cryptographie, la finance et la politique publique.' },
      { id: 'm1-r2', title: 'Playlist vidéo MIT 15.S12 Blockchain and Money', provider: 'YouTube — MIT OCW', type: 'Vidéo', lang: 'EN', duration: '~28h (sél. 4h)', url: 'https://www.youtube.com/playlist?list=PLUl4u3cNGP63UUkfL0onkxF6MYgVa04Fn', description: 'Regarder prioritairement les séances 1 à 6 (Money, Cryptography, Consensus, Technical Foundations).' },
      { id: 'm1-r3', title: 'Stanford CS251 — Cryptocurrencies and Blockchain Technologies', provider: 'Stanford (Dan Boneh)', type: 'Cours Univ.', lang: 'EN', duration: 'Syllabus + slides', url: 'https://cs251.stanford.edu/', description: 'Approche rigoureuse en cryptographie, consensus, économie et scalabilité par l\'une des références académiques mondiales.' },
      { id: 'm1-r4', title: 'Blockchain Demo Interactive (Hash, Blocks, Signatures)', provider: 'Anders Brownworth', type: 'Simulateur', lang: 'EN', duration: '45 min', url: 'https://andersbrownworth.com/blockchain/', description: 'Outil visuel incontournable pour expérimenter SHA-256, nonces, chaînage de blocs et signatures ECDSA.' },
      { id: 'm1-r5', title: 'Bitcoin: A Peer-to-Peer Electronic Cash System (Whitepaper)', provider: 'Satoshi Nakamoto (2008)', type: 'Paper PDF', lang: 'EN', duration: '1h', url: 'https://bitcoin.org/bitcoin.pdf', description: 'Les 9 pages fondatrices qui ont donné naissance à l\'ensemble de l\'industrie blockchain et DeFi.' },
      { id: 'm1-r6', title: 'Ethereum.org — Learn Hub & Rollups', provider: 'Ethereum Foundation', type: 'Doc officielle', lang: 'EN/FR', duration: '1h30', url: 'https://ethereum.org/en/learn/', description: 'Introduction claire au Web3, aux nœuds, au consensus et au passage de L1 vers les Layer 2.' }
    ],
    quiz: [
      {
        question: 'Quel est le nombre maximal de nœuds malveillants (f) qu\'un algorithme BFT classique (comme PBFT) peut tolérer sur n nœuds connus ?',
        options: ['f < n / 2', 'f < n / 3', 'f < n / 4', 'f < 2n / 3'],
        correctIndex: 1,
        explanation: 'Les algorithmes BFT asynchrones/partiellement synchrones garantissent sûreté et vivacité tant que moins d\'un tiers des nœuds sont byzantins (n ≥ 3f + 1).'
      },
      {
        question: 'Dans un bloc contenant 1 024 transactions, combien de hachages intermédiaires faut-il au maximum pour prouver l\'inclusion d\'une transaction via un arbre de Merkle ?',
        options: ['10 hashes', '32 hashes', '512 hashes', '1 024 hashes'],
        correctIndex: 0,
        explanation: 'La hauteur d\'un arbre binaire équilibré est log2(N). Comme 2^10 = 1 024, seulement 10 hashes suffisent pour reconstruire la racine de Merkle.'
      },
      {
        question: 'Quelle propriété cryptographique d\'une fonction de hachage assure qu\'il est infaisable de retrouver deux messages différents produisant la même empreinte ?',
        options: ['Le déterminisme', 'La résistance aux collisions', 'La réversibilité contrôlée', 'L\'homomorphisme additif'],
        correctIndex: 1,
        explanation: 'La résistance aux collisions (coût ~2^128 pour SHA-256) empêche de fabriquer un message frauduleux ayant le même hash qu\'un message légitime.'
      },
      {
        question: 'Quelle est la différence fondamentale entre un Optimistic Rollup et un ZK-Rollup sur Ethereum ?',
        options: [
          'Un Optimistic Rollup stocke ses données hors ligne tandis qu\'un ZK-Rollup utilise le Proof-of-Work',
          'Un Optimistic Rollup utilise des preuves de fraude (avec délai de retrait ~7j) tandis qu\'un ZK-Rollup prouve mathématiquement la validité de chaque lot',
          'Un ZK-Rollup ne peut exécuter que des transferts ETH sans smart contracts',
          'Un Optimistic Rollup a une finalité instantanée sur L1 alors que le ZK-Rollup attend 7 jours'
        ],
        correctIndex: 1,
        explanation: 'Les Optimistic Rollups supposent les transitions valides sauf contestation (délai ~7j pour la sortie vers L1). Les ZK-Rollups joignent une preuve cryptographique de validité vérifiée directement par le contrat L1.'
      },
      {
        question: 'Pourquoi la sécurité d\'une signature ECDSA (secp256k1) impose-t-elle un nonce aléatoire (ou déterministe RFC 6979) strictement unique à chaque signature ?',
        options: [
          'Pour réduire la taille de la transaction sur le réseau P2P',
          'Parce que réutiliser le même nonce sur deux messages permet mathématiquement de retrouver la clé privée',
          'Pour accélérer le calcul de l\'arbre de Merkle',
          'Pour empêcher les attaques par rejeu entre forks'
        ],
        correctIndex: 1,
        explanation: 'Si deux signatures partagent le même nonce k, on obtient deux équations linéaires à deux inconnues (k et la clé privée d), compromettant immédiatement le wallet (faille célèbre de la PS3 et de certains wallets mobiles en 2013).'
      },
      {
        question: 'Dans le Blockchain Stack, à quelle couche appartient Chainlink lorsqu\'il fournit un flux de prix ETH/USD à un protocole de lending ?',
        options: ['Couche 1 (Settlement)', 'Couche Oracles & Middleware', 'Couche Consensus', 'Couche 0 (Matériel)'],
        correctIndex: 1,
        explanation: 'Chainlink opère comme un réseau décentralisé d\'oracles (middleware) permettant aux smart contracts d\'accéder de façon sécurisée à des données externes off-chain.'
      }
    ]
  },

  {
    id: 'm2',
    number: 2,
    title: 'Bitcoin en profondeur et transactions en Python',
    shortTitle: 'Bitcoin & Python',
    hours: 6,
    sessions: '2 × 3h',
    dauphineRef: 'Louis Bertucci (Institut Louis Bachelier – PSL)',
    level: 'Technique',
    category: 'tech',
    summary: 'Disséquer l\'architecture technique de Bitcoin : modèle UTXO, sérialisation de transactions, wallets hiérarchiques déterministes (BIP-32/39/44), programmation en Bitcoin Script et canaux de paiement Lightning Network.',
    objectives: [
      'Comprendre le modèle UTXO (Unspent Transaction Output) et ses avantages par rapport au modèle compte.',
      'Décrire la structure exacte d\'une transaction Bitcoin (legacy, SegWit, Taproot) et la dérivation HD d\'un wallet.',
      'Lire, écrire et simuler en Python un script Bitcoin basé sur une pile (P2PKH, multisig, timelocks CLTV/CSV).',
      'Expliquer le fonctionnement cryptographique du Lightning Network (canaux bidirectionnels, révocation, HTLC).'
    ],
    lessons: [
      {
        id: 'm2-l1',
        title: '2.1 Le modèle UTXO & l\'anatomie d\'une transaction Bitcoin',
        duration: '1h30',
        contentHtml: `
          <p>Contrairement à une banque ou à Ethereum qui maintiennent une table <code>{adresse → solde}</code>, Bitcoin <strong>n'a pas de notion de solde au niveau du protocole</strong>. L'état global du réseau est l'ensemble des <strong>UTXO</strong> (<em>Unspent Transaction Outputs</em> — sorties de transaction non dépensées), comparables à des billets de banque numériques indivisibles que l'on détruit entièrement lors d'une dépense pour en créer de nouveaux (dont un retour de monnaie — <em>change output</em>).</p>
          <h4>Structure d'une transaction Bitcoin (format brut)</h4>
          <div class="overflow-x-auto my-4">
            <table class="min-w-full">
              <thead><tr><th>Champ</th><th>Taille</th><th>Rôle</th></tr></thead>
              <tbody>
                <tr><td><code>version</code></td><td>4 octets</td><td>Numéro de version des règles (1 ou 2 pour BIP-68 CSV).</td></tr>
                <tr><td><code>marker &amp; flag</code> (SegWit)</td><td>2 octets</td><td><code>0x00 0x01</code> si la transaction contient des données témoin séparées.</td></tr>
                <tr><td><code>inputs[]</code></td><td>Variable</td><td>Pointeurs vers les UTXO consommés : <code>txid</code> (32o) + <code>vout</code> (4o) + <code>scriptSig</code> + <code>sequence</code> (4o).</td></tr>
                <tr><td><code>outputs[]</code></td><td>Variable</td><td>Nouveaux UTXO créés : <code>amount</code> en satoshis (8o LE) + <code>scriptPubKey</code> (condition de dépense).</td></tr>
                <tr><td><code>witness[]</code> (SegWit)</td><td>Variable</td><td>Signatures déplacées hors du <code>txid</code> (résout la malléabilité &amp; décote 75% de poids vByte).</td></tr>
                <tr><td><code>locktime</code></td><td>4 octets</td><td>Bloc ou timestamp UNIX minimal avant lequel la transaction ne peut être minée.</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Calcul des frais implicites :</strong> il n'existe pas de champ <code>fee</code> dans une transaction Bitcoin ! Les frais encaissés par le mineur valent toujours :</p>
          <p class="formula-block">\\[\\text{Frais (sat)} = \\sum \\text{Inputs} - \\sum \\text{Outputs}\\]</p>
          <p><strong>SegWit (BIP-141, 2017)</strong> a séparé la signature (<code>witness</code>) pour empêcher la malléabilité des identifiants de transaction (indispensable à Lightning) et introduit la mesure de taille en <em>virtual bytes</em> (\\(1\\text{ vB} = \\text{weight} / 4\\)). <strong>Taproot (BIP-340/341/342, 2021)</strong> ajoute les signatures Schnorr et MAST (arbres de scripts cachés) pour rendre les contrats complexes aussi compacts et privés qu'un transfert simple.</p>
        `,
        keyTakeaways: [
          'Chaque UTXO est consommé intégralement : si vous avez un UTXO de 1 BTC et payez 0,3 BTC, vous créez 0,3 BTC (destinataire) + 0,6999 BTC (change vers vous) + 0,0001 BTC (frais).',
          'Le modèle UTXO favorise la parallélisation de validation et la confidentialité (nouvelle adresse de change à chaque dépense).',
          'SegWit (witness séparé) a débloqué le Lightning Network en éliminant la malléabilité du txid.'
        ]
      },
      {
        id: 'm2-l2',
        title: '2.2 Wallets HD (BIP-39 / 32 / 44) & formats d\'adresses',
        duration: '1h15',
        contentHtml: `
          <p>Un wallet Bitcoin ne « contient » aucune pièce : il gère de manière sécurisée des <strong>clés privées</strong> capables de déverrouiller des UTXO inscrits sur la blockchain. Les wallets modernes sont tous <strong>hiérarchiques déterministes (HD)</strong> :</p>
          <ol>
            <li><strong>BIP-39 (Phrase mnémonique)</strong> : on tire 128 bits (12 mots) ou 256 bits (24 mots) d'entropie cryptographique, on ajoute une somme de contrôle SHA-256, puis on découpe en groupes de 11 bits indexant une liste standard de \\(2^{11} = 2048\\) mots. Une fonction PBKDF2-HMAC-SHA512 (2048 itérations + passphrase optionnelle) dérive une <em>seed</em> de 512 bits.</li>
            <li><strong>BIP-32 (Dérivation arborescente)</strong> : à partir de la seed unique, HMAC-SHA512 génère une clé maîtresse et un <em>chain code</em> permettant de dériver des milliards de paires de clés enfants sans jamais devoir refaire une sauvegarde.</li>
            <li><strong>BIP-44 / 49 / 84 / 86 (Chemins standardisés)</strong> : <code>m / purpose' / coin_type' / account' / change / address_index</code>. Par exemple, <code>m/84'/0'/0'/0/0</code> désigne la 1re adresse de réception Native SegWit (Bitcoin mainnet).</li>
          </ol>
          <div class="overflow-x-auto my-4">
            <table class="min-w-full">
              <thead><tr><th>Format</th><th>Préfixe</th><th>BIP / Encodage</th><th>Poids relatif</th><th>Usage actuel</th></tr></thead>
              <tbody>
                <tr><td><strong>Legacy (P2PKH)</strong></td><td><code>1...</code></td><td>Base58Check</td><td>Référence (100%)</td><td>Historique / compatibilité</td></tr>
                <tr><td><strong>Nested SegWit (P2SH)</strong></td><td><code>3...</code></td><td>BIP-49 / Base58Check</td><td>~75%</td><td>Multisig hérité, transition</td></tr>
                <tr><td><strong>Native SegWit (P2WPKH)</strong></td><td><code>bc1q...</code></td><td>BIP-84 / Bech32</td><td>~58%</td><td>Standard recommandé courant</td></tr>
                <tr><td><strong>Taproot (P2TR)</strong></td><td><code>bc1p...</code></td><td>BIP-86 / Bech32m</td><td>~57% (multisig très compact)</td><td>Standard moderne Schnorr / MAST</td></tr>
              </tbody>
            </table>
          </div>
        `,
        keyTakeaways: [
          'Sauvegarder une seule phrase BIP-39 (12/24 mots) permet de restaurer déterministement toutes vos adresses passées et futures.',
          'La passphrase optionnelle BIP-39 agit comme un « 25e mot » créant un portefeuille complètement distinct (déni plausible).',
          'Préférer Native SegWit (bc1q) ou Taproot (bc1p) pour minimiser durablement les frais en vBytes.'
        ]
      },
      {
        id: 'm2-l3',
        title: '2.3 Bitcoin Script : machine à pile & smart contracts natifs',
        duration: '1h30',
        contentHtml: `
          <p><strong>Bitcoin Script</strong> est un langage de programmation basé sur une <strong>pile (LIFO)</strong>, volontairement <strong>non Turing-complet</strong> (aucune boucle infinie possible), afin de garantir que tout script se termine en un temps borné et d'éviter les attaques DoS sur les nœuds.</p>
          <h4>Exécution pas-à-pas d'un script standard P2PKH</h4>
          <p>Pour dépenser un UTXO, le nœud concatène le <code>scriptSig</code> (fourni par le dépenseur) et le <code>scriptPubKey</code> (verrou inscrit dans l'UTXO) : <code>&lt;sig&gt; &lt;pubKey&gt; OP_DUP OP_HASH160 &lt;pubKeyHash&gt; OP_EQUALVERIFY OP_CHECKSIG</code>.</p>
          <ol>
            <li>Push <code>&lt;sig&gt;</code> puis <code>&lt;pubKey&gt;</code> sur la pile.</li>
            <li><code>OP_DUP</code> duplique <code>&lt;pubKey&gt;</code> au sommet.</li>
            <li><code>OP_HASH160</code> calcule <code>RIPEMD160(SHA256(pubKey))</code>.</li>
            <li>Push <code>&lt;pubKeyHash&gt;</code> attendu, puis <code>OP_EQUALVERIFY</code> vérifie l'égalité (sinon échec immédiat).</li>
            <li><code>OP_CHECKSIG</code> vérifie la signature <code>&lt;sig&gt;</code> sur la transaction avec <code>&lt;pubKey&gt;</code>. Si <code>TRUE</code> (1) reste seul en sommet de pile, la dépense est valide !</li>
          </ol>
          <h4>Primitives avancées : Multisig &amp; Timelocks</h4>
          <ul>
            <li><strong>Multisig (M-sur-N)</strong> : <code>OP_CHECKMULTISIG</code> exige \\(M\\) signatures valides parmi \\(N\\) clés publiques (base des coffres d'entreprise et des canaux Lightning 2-sur-2).</li>
            <li><strong><code>OP_CHECKLOCKTIMEVERIFY</code> (CLTV / BIP-65)</strong> : verrou absolu (hauteur de bloc ou date précise) — utile pour héritage ou escrow.</li>
            <li><strong><code>OP_CHECKSEQUENCEVERIFY</code> (CSV / BIP-112)</strong> : verrou relatif (ex. 144 blocs ≈ 24h après confirmation de l'UTXO parent) — brique essentielle des pénalités Lightning.</li>
            <li><strong><code>OP_RETURN</code></strong> : sortie provably unspendable permettant d'ancrer 80 octets arbitraires (horodatage de documents, preuves cryptographiques).</li>
          </ul>
        `,
        keyTakeaways: [
          'Bitcoin Script est non Turing-complet par design de sécurité : aucun risque de boucle infinie ni de consommation incontrôlée.',
          'En combinant multisig, hashlocks (OP_SHA256) et timelocks (CLTV/CSV), on bâtit des contrats avancés (escrow, héritage, atomic swaps, Lightning).',
          'Taproot/MAST ne révèle on-chain que la branche réellement exécutée du smart contract.'
        ]
      },
      {
        id: 'm2-l4',
        title: '2.4 Le Lightning Network : canaux de paiement & routage HTLC',
        duration: '1h45',
        contentHtml: `
          <p>Avec des blocs de ~1 à 4 Mo toutes les 10 minutes (~7 TPS), la couche 1 de Bitcoin ne peut absorber les paiements mondiaux du quotidien. Le <strong>Lightning Network (Layer 2)</strong> permet des millions de transactions quasi instantanées à frais infimes tout en conservant la sécurité finale de Bitcoin L1.</p>
          <h4>1. Canal de paiement bidirectionnel &amp; révocation asymétrique (LN-Penalty)</h4>
          <p>Alice et Bob ouvrent un canal en publiant une unique transaction on-chain (<em>funding transaction</em>) vers un multisig 2-sur-2. Ils échangent ensuite hors chaîne des <strong>transactions d'engagement (<em>commitment transactions</em>)</strong> pré-signées qui mettent à jour leurs soldes respectifs.</p>
          <p><strong>Comment empêcher la triche (diffuser un ancien état plus favorable) ?</strong> Chaque nouvel état utilise un secret de révocation : si Alice diffuse un ancien état révoqué, une branche script avec <code>OP_CSV</code> l'oblige à attendre (ex. 144 blocs), tandis que Bob dispose d'une clé de pénalité immédiate lui permettant de <strong>saisir 100% des fonds du canal</strong> !</p>
          <h4>2. Paiements multi-sauts : HTLC (Hashed TimeLock Contracts)</h4>
          <p>Alice veut payer Carol sans canal direct, en passant par Bob (Alice → Bob → Carol) :</p>
          <ol>
            <li>Carol génère un secret aléatoire \\(R\\), calcule \\(H = \\text{SHA256}(R)\\) et envoie une facture (<em>BOLT-11 invoice</em>) contenant \\(H\\).</li>
            <li>Alice verrouille les sats vers Bob avec un HTLC : <em>« Bob peut réclamer s'il révèle \\(R\\) tel que \\(\\text{SHA256}(R)=H\\) avant \\(t_1\\) (ex. 40 blocs), sinon Alice récupère ses fonds. »</em></li>
            <li>Bob crée un HTLC similaire vers Carol avec un délai plus court \\(t_2 < t_1\\) (ex. 20 blocs).</li>
            <li>Carol révèle \\(R\\) à Bob pour encaisser. Dès que Bob connaît \\(R\\), il le révèle instantanément à Alice pour se rembourser. <strong>Le paiement est atomique</strong> : soit toute la chaîne aboutit, soit personne ne perd de fonds.</li>
          </ol>
          <p>Le routage est protégé par un chiffrement en oignon (<em>Sphinx onion routing</em>) : chaque nœud intermédiaire ne connaît que le saut précédent et le saut suivant.</p>
        `,
        keyTakeaways: [
          'Seules l\'ouverture et la fermeture du canal touchent la blockchain Bitcoin ; des millions de mises à jour intermédiaires restent off-chain.',
          'Le mécanisme de pénalité (LN-Penalty via OP_CSV) dissuade rationnellement la diffusion d\'anciens états.',
          'Les HTLC assurent des paiements multi-sauts sans confiance (trustless) et atomiques, et servent aussi aux Atomic Swaps inter-chaînes.'
        ]
      }
    ],
    lab: {
      title: 'TP 2 — Construire une adresse, un UTXO et un interpréteur Bitcoin Script en Python',
      objective: 'Coder en Python 3 pur les briques clés d\'une transaction Bitcoin (Hash160, sérialisation UTXO, exécution d\'une pile P2PKH et logique HTLC Lightning).',
      duration: '1h30',
      language: 'python',
      description: 'Ce script complet fonctionne directement avec la bibliothèque standard Python 3 (aucune dépendance externe requise). Exécutez-le localement et modifiez les entrées pour provoquer des rejets de validation.',
      steps: [
        'Exécuter le script ci-dessous avec python3 tp_bitcoin.py.',
        'Observer le Hash160 (SHA-256 suivi de RIPEMD-160) et le checksum double-SHA256 de l\'adresse.',
        'Tester une mauvaise signature ou une mauvaise clé publique dans run_p2pkh() et vérifier que la pile retourne False.',
        'Compléter un test de HTLC où le préimage R ne correspond pas au hash H : constater que la voie de remboursement après timelock est la seule issue.'
      ],
      codeSnippet: `import hashlib, struct

def sha256(b: bytes) -> bytes:
    return hashlib.sha256(b).digest()

def hash256(b: bytes) -> bytes:
    return sha256(sha256(b))

def hash160(b: bytes) -> bytes:
    return hashlib.new("ripemd160", sha256(b)).digest()

# 1. Mini sérialisation d'un Input / Output UTXO Bitcoin
def serialize_utxo_tx(prev_txid_hex: str, vout: int, out_satoshis: int, pubkey_hash: bytes) -> bytes:
    version = struct.pack("<I", 1)                    # uint32 little-endian
    in_count = b"\\x01"
    prev_txid_le = bytes.fromhex(prev_txid_hex)[::-1] # Bitcoin stocke le txid inversé
    vout_le = struct.pack("<I", vout)
    script_sig = b""                                  # Vide avant signature
    sequence = b"\\xff\\xff\\xff\\xff"
    out_count = b"\\x01"
    amount_le = struct.pack("<Q", out_satoshis)       # uint64 little-endian
    # scriptPubKey P2PKH: OP_DUP(76) OP_HASH160(a9) push20(14) <h160> OP_EQUALVERIFY(88) OP_CHECKSIG(ac)
    script_pubkey = b"\\x76\\xa9\\x14" + pubkey_hash + b"\\x88\\xac"
    spk_len = bytes([len(script_pubkey)])
    locktime = struct.pack("<I", 0)
    return version + in_count + prev_txid_le + vout_le + b"\\x00" + sequence + out_count + amount_le + spk_len + script_pubkey + locktime

# 2. Mini-interpréteur à pile Bitcoin Script (P2PKH)
def run_p2pkh(sig: bytes, pubkey: bytes, expected_h160: bytes, verify_sig_fn) -> bool:
    stack = [sig, pubkey]                     # scriptSig poussé sur la pile
    stack.append(stack[-1])                   # OP_DUP
    stack.append(hash160(stack.pop()))        # OP_HASH160
    stack.append(expected_h160)               # <pubKeyHash>
    if stack.pop() != stack.pop():            # OP_EQUALVERIFY
        return False
    pk = stack.pop()
    s = stack.pop()
    stack.append(verify_sig_fn(s, pk))        # OP_CHECKSIG
    return len(stack) == 1 and bool(stack[-1])

# 3. Vérification logique HTLC (Lightning Network)
def eval_htlc(preimage: bytes, expected_hash: bytes, block_height: int, timeout: int, is_bob: bool) -> str:
    if is_bob and sha256(preimage) == expected_hash:
        return "VALID: Bob réclame les fonds en révélant le secret R !"
    if (not is_bob) and block_height >= timeout:
        return "VALID: Timeout dépassé, Alice récupère ses fonds."
    return "INVALID: Condition HTLC non satisfaite."

# --- Démonstration ---
demo_pubkey = b"\\x02" + sha256(b"cle_publique_demo") # 33 octets compressés
demo_h160 = hash160(demo_pubkey)
demo_sig = sha256(b"sig_valide:" + demo_pubkey)

raw_tx = serialize_utxo_tx("aa" * 32, 0, 50_000, demo_h160)
print("Tx brute (octets):", len(raw_tx), "| TXID:", hash256(raw_tx)[::-1].hex())

ok = run_p2pkh(demo_sig, demo_pubkey, demo_h160, lambda s, pk: s == sha256(b"sig_valide:" + pk))
print("Validation script P2PKH:", ok)

secret_R = b"lightning_secret_42"
H = sha256(secret_R)
print(eval_htlc(secret_R, H, block_height=850_010, timeout=850_040, is_bob=True))
print(eval_htlc(b"mauvais_secret", H, block_height=850_010, timeout=850_040, is_bob=True))
print(eval_htlc(b"", H, block_height=850_045, timeout=850_040, is_bob=False))`,
      solutionNotes: 'Note de production : la vraie vérification ECDSA dans Programming Bitcoin (Jimmy Song) remplace verify_sig_fn par la classe Signature et Point sur la courbe secp256k1 (calcul u*G + v*P == R). Pour générer de vraies adresses Bitcoin, n\'utilisez jamais un script maison : passez par des bibliothèques auditées (bitcoinlib, python-bitcointx, BDK).'
    },
    resources: [
      { id: 'm2-r1', title: 'Programming Bitcoin — Code source & Notebooks Python', provider: 'Jimmy Song (GitHub)', type: 'Livre + Code', lang: 'EN', duration: '13 chapitres', url: 'https://github.com/jimmysong/programmingbitcoin', description: 'Construisez une librairie Bitcoin complète depuis zéro en Python : corps finis, courbes elliptiques, sérialisation, Script, SegWit.' },
      { id: 'm2-r2', title: 'Mastering Bitcoin (3e édition — Open Source)', provider: 'Antonopoulos & Harding (GitHub)', type: 'Livre gratuit', lang: 'EN', duration: 'Référence', url: 'https://github.com/bitcoinbook/bitcoinbook', description: 'La bible technique de Bitcoin (UTXO, HD Wallets BIP-39/32, transactions, Taproot). Lecture directe gratuite via BOOK.md.' },
      { id: 'm2-r3', title: 'Mastering the Lightning Network (Open Source)', provider: 'Antonopoulos, Osuntokun & Pickhardt', type: 'Livre gratuit', lang: 'EN', duration: 'Référence', url: 'https://github.com/lnbook/lnbook', description: 'Guide complet des canaux bidirectionnels, HTLC, BOLTs, liquidité et routage onion.' },
      { id: 'm2-r4', title: 'Learn Me A Bitcoin — Guides visuels interactifs', provider: 'Greg Walker', type: 'Site interactif', lang: 'EN', duration: '2h', url: 'https://learnmeabitcoin.com/', description: 'Les meilleurs schémas interactifs du web pour visualiser octet par octet les transactions, opcodes et clés.' },
      { id: 'm2-r5', title: 'Bitcoin Developer Documentation', provider: 'Bitcoin.org', type: 'Doc officielle', lang: 'EN', duration: 'Référence', url: 'https://developer.bitcoin.org/', description: 'Référence officielle des RPC Bitcoin Core, structures de blocs et formats P2P.' }
    ],
    quiz: [
      {
        question: 'Comment sont définis les frais de transaction encaissés par un mineur Bitcoin ?',
        options: [
          'Dans un champ explicite fee_satoshis en fin de transaction',
          'Implicitement par la différence : Somme(Inputs) - Somme(Outputs)',
          'Par un pourcentage fixe de 0,3% du montant transféré',
          'Par vote mensuel de la Bitcoin Foundation'
        ],
        correctIndex: 1,
        explanation: 'Aucune variable de frais n\'existe dans le format brut : tout satoshi des UTXO consommés qui n\'est pas réalloué en sortie revient au mineur via la transaction coinbase.'
      },
      {
        question: 'Quel problème critique la mise à niveau SegWit (BIP-141) a-t-elle résolu pour rendre le Lightning Network viable ?',
        options: [
          'L\'augmentation de l\'offre maximale au-delà de 21 millions de BTC',
          'La malléabilité des identifiants de transaction (txid) due aux signatures',
          'La suppression complète des clés privées',
          'L\'ajout de boucles Turing-complètes dans Bitcoin Script'
        ],
        correctIndex: 1,
        explanation: 'En déplaçant les signatures dans la zone witness exclue du calcul du txid, SegWit empêche qu\'un tiers ne modifie l\'identifiant d\'une transaction parente (indispensable pour pré-signer des transactions d\'engagement Lightning).'
      },
      {
        question: 'Dans le chemin de dérivation HD m/84\'/0\'/0\'/0/0, à quel format d\'adresse correspond le code 84\' ?',
        options: ['Legacy (1...)', 'Nested SegWit (3...)', 'Native SegWit Bech32 (bc1q...)', 'Taproot Bech32m (bc1p...)'],
        correctIndex: 2,
        explanation: 'BIP-44 = Legacy, BIP-49 = Nested SegWit (3...), BIP-84 = Native SegWit (bc1q...), BIP-86 = Taproot (bc1p...).'
      },
      {
        question: 'Pourquoi les concepteurs de Bitcoin ont-ils volontairement rendu Bitcoin Script non Turing-complet ?',
        options: [
          'Parce que Python n\'existait pas en 2008',
          'Pour garantir la terminaison rapide de chaque vérification et protéger les nœuds contre les boucles infinies / DoS',
          'Pour empêcher tout usage de signatures multisig',
          'Parce que les courbes elliptiques interdisent les conditions if/else'
        ],
        correctIndex: 1,
        explanation: 'Sans boucle ni récursion, le temps d\'exécution maximal d\'un script Bitcoin est strictement borné et prévisible par n\'importe quel nœud validateur.'
      },
      {
        question: 'Dans un paiement Lightning multi-sauts Alice → Bob → Carol via HTLC, quel délai (timelock) doit être le plus court ?',
        options: [
          'Le HTLC Alice → Bob',
          'Le HTLC Bob → Carol',
          'Les deux doivent être strictement égaux',
          'Aucun timelock n\'est nécessaire avec un HTLC'
        ],
        correctIndex: 1,
        explanation: 'Le délai Bob → Carol doit expirer avant Alice → Bob (t2 < t1) afin que Bob ait le temps de récupérer ses fonds auprès d\'Alice dès que Carol lui révèle le préimage R.'
      }
    ]
  },

  {
    id: 'm3',
    number: 3,
    title: 'Staking, Infrastructures & Création d\'entreprise Crypto',
    shortTitle: 'Staking & Startup Crypto',
    hours: 6,
    sessions: '2 × 3h',
    dauphineRef: 'Thomas de Phuoc',
    level: 'Intermédiaire',
    category: 'finance',
    summary: 'Maîtriser l\'infrastructure de production blockchain, l\'économie du staking Ethereum (solo, institutionnel, liquid staking, restaking EigenLayer), l\'architecture des stablecoins et les fondamentaux juridiques/financiers pour créer une entreprise crypto.',
    objectives: [
      'Architecturer un nœud de validation Ethereum (Execution + Consensus client, MEV-Boost, surveillance).',
      'Calculer le rendement net d\'un validateur et analyser les risques de slashing et de déviation LST (stETH/rETH).',
      'Distinguer les 4 grandes architectures de stablecoins et leurs vecteurs de risque (réserve, liquidité, de-peg).',
      'Structurer la création d\'une entreprise Web3 : choix juridique, levée Equity vs SAFT/Token Warrant, trésorerie multisig et conformité MiCA.'
    ],
    lessons: [
      {
        id: 'm3-l1',
        title: '3.1 Infrastructure blockchain & fonctionnement du Staking PoS Ethereum',
        duration: '1h45',
        contentHtml: `
          <p>Depuis <em>The Merge</em> (septembre 2022), chaque nœud validateur Ethereum associe deux clients logiciels communicant via l'<em>Engine API</em> :</p>
          <ul>
            <li><strong>Client d'exécution (EL)</strong> : Geth, Nethermind, Besu ou Reth. Exécute les transactions EVM, maintient le state et gère la mempool.</li>
            <li><strong>Client de consensus (CL)</strong> : Prysm, Lighthouse, Teku, Nimbus ou Lodestar. Gère la Beacon Chain, les attestations, le choix de fork (LMD-GHOST) et la finalité (Casper FFG).</li>
            <li><strong>Couche MEV-Boost (PBS)</strong> : externalise la construction du bloc à des <em>block builders</em> spécialisés via des <em>relays</em> pour capter la MEV (arbitrages, liquidations) sans complexifier le validateur.</li>
          </ul>
          <h4>Paramètres économiques du Staking Ethereum</h4>
          <ul>
            <li><strong>Dépôt par validateur</strong> : 32 ETH (plafond de solde effectif historique ; évolutions Pectra vers des plafonds étendus jusqu'à 2048 ETH pour les opérateurs institutionnels).</li>
            <li><strong>Cadence</strong> : 1 <em>slot</em> = 12 secondes ; 1 <em>epoch</em> = 32 slots (6,4 minutes). La finalité économique est atteinte en 2 epochs (~12,8 min) si au moins 2/3 des validateurs votent de concert.</li>
            <li><strong>3 sources de rendement</strong> : (1) récompenses de consensus (émission décroissante en \\(1/\\sqrt{\\text{total ETH staké}}\\)), (2) <em>priority fees</em> (tips EIP-1559) de la couche d'exécution, (3) paiements MEV-Boost.</li>
            <li><strong>Pénalités vs Slashing</strong> : une panne hors-ligne entraîne une perte modeste équivalente au rendement manqué (sauf <em>inactivity leak</em> global). En revanche, une faute grave (<em>double signing</em> de deux blocs/attestations contradictoires) déclenche un <strong>slashing</strong> : brûlure immédiate d'une fraction du stake (min. 1 ETH, aggravée si beaucoup de validateurs fautent simultanément — protection anti-corrélation) et expulsion forcée.</li>
          </ul>
        `,
        keyTakeaways: [
          'Un nœud Ethereum post-Merge combine obligatoirement un client d\'exécution (Geth/Reth/Nethermind) et un client de consensus (Lighthouse/Prysm/Teku).',
          'Le rendement de staking baisse mécaniquement quand le taux de staking global augmente (~1/√N).',
          'Le slashing sanctionne la malveillance (double signature) et non une simple coupure internet passagère.'
        ]
      },
      {
        id: 'm3-l2',
        title: '3.2 Écosystème du Staking, Liquid Staking & Restaking (EigenLayer)',
        duration: '1h15',
        contentHtml: `
          <div class="overflow-x-auto my-4">
            <table class="min-w-full">
              <thead><tr><th>Catégorie</th><th>Exemples d'acteurs</th><th>Seuil</th><th>Liquidité</th><th>Risques principaux</th></tr></thead>
              <tbody>
                <tr><td><strong>Solo Staking</strong></td><td>Opérateur indépendant</td><td>32 ETH</td><td>Verrouillé (file retrait)</td><td>Maintenance 24/7, matériel, erreur de clé</td></tr>
                <tr><td><strong>Staking-as-a-Service (StaaS)</strong></td><td>Kiln, Figment, P2P.org</td><td>32 ETH+ (institutionnel)</td><td>Verrouillé (souvent custodian)</td><td>Frais (5-15%), risque opérateur</td></tr>
                <tr><td><strong>Liquid Staking (LST)</strong></td><td>Lido (<code>stETH</code>), Rocket Pool (<code>rETH</code>), Coinbase (<code>cbETH</code>)</td><td>Aucun minimum</td><td>Liquide en DeFi (collatéral, LP)</td><td>Risque smart contract, de-peg marché secondaire, centralisation</td></tr>
                <tr><td><strong>Restaking (LRT)</strong></td><td>EigenLayer, Ether.fi, Renzo</td><td>Variable</td><td>Liquide via LRT</td><td>Risque de <em>slashing en cascade</em> (AVS multiples)</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Comprendre la différence stETH vs rETH :</strong> <code>stETH</code> (Lido) est un jeton <em>rebasing</em> dont la quantité dans votre wallet augmente chaque jour (pour la DeFi, on utilise son enveloppe non-rebasing <code>wstETH</code>). <code>rETH</code> (Rocket Pool) conserve un nombre fixe de tokens dont le taux de change face à l'ETH s'apprécie au fil du temps — souvent plus simple sur le plan comptable et fiscal.</p>
          <p><strong>Restaking (EigenLayer) :</strong> permet de réutiliser des ETH déjà stakés (nativement ou via LST) pour sécuriser d'autres services décentralisés appelés <strong>AVS</strong> (<em>Actively Validated Services</em> : ponts, oracles, couches de disponibilité de données). Rendement supérieur, mais exposition à des conditions de slashing supplémentaires : ne jamais empiler le risque sans rémunération proportionnelle !</p>
        `,
        keyTakeaways: [
          'Le Liquid Staking transforme un actif immobilisé en collatéral productif utilisable dans toute la DeFi (Aave, Curve, Pendle).',
          'Toujours vérifier si un LST est rebasing (stETH) ou value-accruing (wstETH, rETH) avant de l\'intégrer ou le déclarer.',
          'Le Restaking améliore l\'efficience du capital mais empile le risque smart contract et le risque de slashing.'
        ]
      },
      {
        id: 'm3-l3',
        title: '3.3 Panorama des Stablecoins : mécanismes, réserves & risques de de-peg',
        duration: '1h30',
        contentHtml: `
          <p>Les stablecoins sont le pont monétaire vital entre TradFi et DeFi (plus de 200 Md$ de capitalisation et des milliers de milliards réglés on-chain chaque année). Quatre grandes architectures coexistent :</p>
          <ol>
            <li><strong>Fiat-backed centralisés (USDC, USDT, EURCV, PYUSD)</strong> : 1 token = 1 $ ou 1 € en dépôt bancaire ou Bons du Trésor courts (T-Bills). Efficience maximale mais risque bancaire / contrepartie (ex. de-peg temporaire de l'USDC à 0,87 $ lors de la faillite de Silicon Valley Bank en mars 2023) et pouvoir de gel (<code>blacklist</code>). En Europe, soumis au statut <strong>EMT</strong> de MiCA.</li>
            <li><strong>Crypto-collatéralisés (DAI / USDS de Sky, LUSD de Liquity)</strong> : émis contre un sur-collatéral crypto (110% à 150%+). Décentralisés et auditables on-chain, mais gourmands en capital et sensibles aux chocs de corrélation et aux liquidations rapides.</li>
            <li><strong>Synthétiques delta-neutres (USDe d'Ethena)</strong> : 1 $ d'ETH/stETH en spot couvert par une position <em>short perpétuelle</em> équivalente (delta = 0). Génère du rendement via le funding rate, mais s'expose à des taux de financement négatifs prolongés et au risque d'exchange dérivé.</li>
            <li><strong>Algorithmiques purs (ex. Terra UST)</strong> : sans collatéral exogène, reposent sur un token secondaire de seigneuriage. Vulnérables à la <em>spirale de la mort</em> (étudiée mathématiquement en Module 6).</li>
          </ol>
          <div class="callout-info"><strong>Règle d'analyse financière :</strong> évaluer tout stablecoin selon 4 axes — <em>qualité &amp; liquidité du collatéral</em>, <em>mécanisme d'arbitrage primaire (mint/redeem)</em>, <em>transparence des preuves de réserves</em> et <em>conformité réglementaire (MiCA EMT/ART)</em>.</div>
        `,
        keyTakeaways: [
          'Un stablecoin sans mécanisme fiable de rachat 1:1 (redeem) dépend uniquement de la confiance spéculative du marché secondaire.',
          'MiCA interdit les intérêts sur les EMT/ART en Europe, créant une distinction nette entre monnaie électronique on-chain et produits de rendement.',
          'Le de-peg de mars 2023 (SVB / USDC) a démontré la dépendance systémique entre la DeFi et le système bancaire traditionnel.'
        ]
      },
      {
        id: 'm3-l4',
        title: '3.4 Créer une entreprise crypto / Web3 : structuration, financement & trésorerie',
        duration: '1h30',
        contentHtml: `
          <p>Lancer une startup Web3 en Europe nécessite d'articuler simultanément une proposition de valeur réelle, un modèle économique pérenne et une architecture juridique compatible MiCA :</p>
          <ul>
            <li><strong>Choix de la structure &amp; du modèle d'affaires</strong> : société commerciale classique (SAS en France) pour le produit/SaaS/infra (ex. Kiln, Ledger, Waltio) ; éventuellement couplée à une Fondation étrangère (Suisse, Caymans) uniquement si un protocole décentralisé et un token de gouvernance se justifient réellement.</li>
            <li><strong>Financement (Equity vs Tokens)</strong> :
              <ul>
                <li><em>Seed Equity + Token Warrant</em> : les investisseurs achètent des actions avec une option sur une fraction d'une future émission de tokens (aligne la gouvernance et évite le risque fiscal immédiat).</li>
                <li><em>SAFT (Simple Agreement for Future Tokens)</em> : promesse de livraison de tokens futurs avant lancement du mainnet (à encadrer juridiquement pour ne pas être requalifié en offre illégale de titres financiers).</li>
              </ul>
            </li>
            <li><strong>Hygiène de trésorerie (Treasury Management)</strong> : ne jamais conserver 100% de la trésorerie en token natif volatil ni sur un seul wallet EOA. Standard industriel : <strong>multisig Safe (3-sur-5 ou 4-sur-7)</strong> avec hardware wallets distincts, séparation runway fiat (18-24 mois en €/$) et trésorerie on-chain, comptabilité conforme <strong>ANC 2018-07</strong>.</li>
            <li><strong>Conformité dès le jour 1</strong> : évaluer tôt l'applicabilité du statut <strong>PSCA</strong> (MiCA) en France auprès de l'AMF, intégrer la Travel Rule, prévoir les audits de smart contracts (2 audits indépendants + programme de Bug Bounty Immunefi avant mainnet).</li>
          </ul>
        `,
        keyTakeaways: [
          'Un token n\'est pas un business model magique : commencez par valider un besoin client solvable (product-market fit).',
          'Standard de sécurité trésorerie : multisig Safe (M-sur-N) + runway fiat sécurisé + audits multiples avant mise en production.',
          'L\'articulation Equity / Token Warrant / Fondation doit impérativement être validée par des avocats spécialisés MiCA & fiscalité (cf. Modules 7 et 10).'
        ]
      }
    ],
    lab: {
      title: 'TP 3 — Modéliser le rendement net d\'un validateur Ethereum & checklist startup',
      objective: 'Comparer financièrement le Solo Staking, un prestataire StaaS et le Liquid Staking (Lido/Rocket Pool) sur un portefeuille de 320 ETH.',
      duration: '1h',
      language: 'python',
      description: 'Utilisez ce mini-modèle financier Python pour mesurer l\'impact des commissions, du coût serveur et de la variation du prix ETH sur votre rendement net réel.',
      steps: [
        'Exécuter le script Python et comparer le rendement net annuel (en ETH et en €) entre Solo Staking, StaaS (commission 10%) et Liquid Staking (Lido 10%).',
        'Faire varier eth_price_eur (1 500 €, 3 000 €, 5 000 €) pour identifier le seuil de rentabilité du solo staking face aux coûts fixes d\'infrastructure.',
        'Rédiger une checklist de 8 points « Go-Live » pour une startup Web3 française (sécurité clés, audits, PSCA/MiCA, trésorerie multisig, fiscalité).'
      ],
      codeSnippet: `# Comparateur de rendement net de staking Ethereum (base 320 ETH = 10 validateurs)
def compare_staking(eth_staked=320, eth_price_eur=3000, apr_consensus=0.028, apr_exec_mev=0.008, infra_eur_year=3600):
    gross_apr = apr_consensus + apr_exec_mev
    gross_eth = eth_staked * gross_apr

    scenarios = {
        "Solo Staking (infra locale)": {
            "commission": 0.00,
            "infra_eur": infra_eur_year,
            "notes": "Souplesse maximale, risque opérationnel interne"
        },
        "StaaS Institutionnel (ex. Kiln 10%)": {
            "commission": 0.10,
            "infra_eur": 0,
            "notes": "SLA 99.9%, non-custodial, reporting comptable"
        },
        "Liquid Staking (ex. Lido 10%)": {
            "commission": 0.10,
            "infra_eur": 0,
            "notes": "Liquide (wstETH utilisable en DeFi), risque smart contract"
        },
    }

    print(f"Rendement brut annuel: {gross_eth:.2f} ETH ({gross_eth * eth_price_eur:,.0f} € | {gross_apr*100:.2f}%)\\n")
    for name, cfg in scenarios.items():
        net_eth = gross_eth * (1 - cfg["commission"]) - (cfg["infra_eur"] / eth_price_eur)
        net_apr = (net_eth / eth_staked) * 100
        print(f"- {name}: {net_eth:.2f} ETH/an ({net_eth * eth_price_eur:,.0f} €) | APR net = {net_apr:.2f}% | {cfg['notes']}")

compare_staking()`,
      solutionNotes: 'Sur 320 ETH (~960 k€), les frais fixes de serveur (3 600 €/an ≈ 0,37%) sont bien inférieurs à une commission de 10% sur le yield (~0,36% de l\'encours soit ~10 368 €/an). À l\'inverse, sous ~32 ETH ou sans équipe DevOps 24/7, un prestataire StaaS ou un LST réduit fortement le risque de pénalités et d\'erreur humaine.'
    },
    resources: [
      { id: 'm3-r1', title: 'Ethereum.org — Staking Hub & Comparatif des options', provider: 'Ethereum Foundation', type: 'Doc officielle', lang: 'EN/FR', duration: '1h', url: 'https://ethereum.org/en/staking/', description: 'Comparaison officielle solo staking, staking-as-a-service, pooled staking et risques.' },
      { id: 'm3-r2', title: 'Proof-of-Stake Mechanics (Casper FFG & LMD-GHOST)', provider: 'Ethereum.org', type: 'Doc technique', lang: 'EN', duration: '1h', url: 'https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/', description: 'Spécification claire des slots, epochs, finalité, pénalités et slashing.' },
      { id: 'm3-r3', title: 'Upgrading Ethereum — Livre complet sur le PoS', provider: 'Ben Edgington (Consensys)', type: 'Livre gratuit', lang: 'EN', duration: 'Référence', url: 'https://eth2book.info/', description: 'La référence technique gratuite la plus exhaustive sur l\'architecture de la Beacon Chain.' },
      { id: 'm3-r4', title: 'Lido Protocol Documentation', provider: 'Lido DAO', type: 'Doc protocole', lang: 'EN', duration: '45 min', url: 'https://docs.lido.fi/', description: 'Comprendre stETH vs wstETH, l\'oracle de staking et la gouvernance des opérateurs de nœuds.' },
      { id: 'm3-r5', title: 'EigenLayer Documentation (Restaking & AVS)', provider: 'EigenLabs', type: 'Doc protocole', lang: 'EN', duration: '45 min', url: 'https://docs.eigenlayer.xyz/', description: 'Architecture du restaking natif/LST, opérateurs et sécurité partagée.' },
      { id: 'm3-r6', title: 'DefiLlama — Dashboards Staking, LST & Stablecoins', provider: 'DefiLlama', type: 'Data Live', lang: 'EN', duration: 'Exploration', url: 'https://defillama.com/', description: 'Source gratuite n°1 pour suivre la TVL, les parts de marché LST et la capitalisation réelle des stablecoins.' },
      { id: 'm3-r7', title: 'a16z Crypto — Resources & Startup Guides', provider: 'Andreessen Horowitz', type: 'Guides', lang: 'EN', duration: '2h', url: 'https://a16zcrypto.com/', description: 'Articles stratégiques sur le lancement, la gouvernance, la sécurité et la mise en marché des startups Web3.' }
    ],
    quiz: [
      {
        question: 'Quel événement déclenche un véritable "slashing" (perte importante de capital et expulsion) sur Ethereum Proof-of-Stake ?',
        options: [
          'Une coupure internet de 30 minutes',
          'Une double signature (proposer ou attester deux blocs contradictoires pour le même slot/epoch)',
          'Ne pas utiliser MEV-Boost',
          'L\'absence de transaction dans la mempool'
        ],
        correctIndex: 1,
        explanation: 'Une panne hors-ligne occasionne une pénalité mineure. Le slashing sanctionne exclusivement des fautes prouvables de sécurité (double vote, surround vote, double proposition).'
      },
      {
        question: 'Quelle est la durée d\'une epoch Ethereum (32 slots de 12 secondes) ?',
        options: ['1 minute', '6,4 minutes (384 secondes)', '12,8 minutes', '1 heure'],
        correctIndex: 1,
        explanation: '32 × 12 s = 384 s = 6,4 minutes. La finalité (Casper FFG) est généralement atteinte après 2 epochs, soit 12,8 minutes.'
      },
      {
        question: 'Pourquoi les protocoles DeFi préfèrent-ils généralement intégrer wstETH plutôt que stETH ?',
        options: [
          'Parce que wstETH a un rendement double',
          'Parce que wstETH ne rebase pas : le solde en tokens reste fixe tandis que sa valeur unitaire augmente, simplifiant la comptabilité des pools et coffres',
          'Parce que stETH ne fonctionne pas sur Ethereum',
          'Parce que wstETH supprime totalement le risque de slashing'
        ],
        correctIndex: 1,
        explanation: 'Les tokens rebasing modifient dynamiquement balanceOf() sans événement Transfer, ce qui casse ou complique la comptabilité interne de nombreux AMM, vaults et protocoles de lending.'
      },
      {
        question: 'Quel est le principal risque spécifique introduit par le Restaking (type EigenLayer) par rapport au staking Ethereum simple ?',
        options: [
          'L\'absence totale de récompenses',
          'Le risque de slashing supplémentaire (ou en cascade) lié aux règles de sécurité des AVS additionnels',
          'L\'obligation de repasser au Proof-of-Work',
          'L\'impossibilité d\'utiliser des wallets multisig'
        ],
        correctIndex: 1,
        explanation: 'En réutilisant le même capital pour garantir plusieurs services (AVS), un validateur s\'expose aux conditions de pénalité de chacun de ces services.'
      },
      {
        question: 'Quel standard de gestion de trésorerie est recommandé pour une startup Web3 afin d\'éliminer le point de défaillance unique sur les fonds ?',
        options: [
          'Un wallet navigateur MetaMask sur l\'ordinateur du CEO',
          'Un smart contract multisig (ex. Safe 3-sur-5) combiné à des hardware wallets répartis et un runway fiat séparé',
          'Un compte personnel sur une plateforme non régulée',
          'Partager la seed phrase dans Slack entre fondateurs'
        ],
        correctIndex: 1,
        explanation: 'Le multisig M-sur-N protège contre le vol, la perte ou la malveillance d\'un individu isolé et assure la traçabilité interne de chaque décaissement.'
      }
    ]
  },

  {
    id: 'm4',
    number: 4,
    title: 'Ethereum en profondeur et smart contract en Solidity',
    shortTitle: 'Ethereum & Solidity',
    hours: 6,
    sessions: '2 × 3h',
    dauphineRef: 'Louis Bertucci (Institut Louis Bachelier – PSL)',
    level: 'Technique',
    category: 'tech',
    summary: 'Comprendre la machine virtuelle Ethereum (EVM), le cycle de vie d\'un smart contract, coder et déployer un contrat d\'enchère décentralisée ainsi qu\'un mini-AMM en Solidity, et prévenir les vulnérabilités critiques.',
    objectives: [
      'Décrire le fonctionnement de l\'EVM : comptes EOA vs Contract, World State, Stack/Memory/Storage, Gas et EIP-1559.',
      'Maîtriser la syntaxe Solidity moderne (0.8.x) : mappings, structs, modifiers, events, appels externes et standards ERC-20/721/4626.',
      'Concevoir, tester et sécuriser un contrat d\'enchère décentralisée (Pull-over-Push) et un contrat de swap DeFi constant-product.',
      'Identifier et corriger les failles majeures (Reentrancy, DoS, Access Control, manipulation d\'oracle, delegatecall).'
    ],
    lessons: [
      {
        id: 'm4-l1',
        title: '4.1 L\'Ethereum Virtual Machine (EVM), Gas & EIP-1559',
        duration: '1h30',
        contentHtml: `
          <p>Ethereum est un <strong>ordinateur mondial déterministe basé sur un modèle compte</strong>. Contrairement à Bitcoin, chaque bloc fait transiter un état global (<em>World State</em>, stocké dans un <em>Merkle Patricia Trie</em>) : \\(\\sigma_{t+1} = \\Upsilon(\\sigma_t, T)\\).</p>
          <h4>Les 2 types de comptes Ethereum</h4>
          <ul>
            <li><strong>EOA (Externally Owned Account)</strong> : contrôlé par une clé privée secp256k1. Possède un <code>balance</code> (en wei, \\(1\\text{ ETH} = 10^{18}\\text{ wei}\\)) et un <code>nonce</code> anti-rejeu. Seul un EOA (ou un compte ERC-4337 via bundler) initie une transaction.</li>
            <li><strong>Contract Account</strong> : possède du code (bytecode EVM immuable) et un <code>storage</code> persistant. Ne peut jamais s'exécuter seul ; il réagit uniquement à une transaction ou un appel d'un autre contrat.</li>
          </ul>
          <h4>Emplacements mémoire de l'EVM (enjeu direct d'optimisation Gas)</h4>
          <div class="overflow-x-auto my-4">
            <table class="min-w-full">
              <thead><tr><th>Zone</th><th>Persistance</th><th>Coût Gas relatif</th><th>Usage typique</th></tr></thead>
              <tbody>
                <tr><td><strong>Stack</strong></td><td>Durée d'un opcode</td><td>Très faible (3 gas)</td><td>Calculs arithmétiques (1024 mots de 256 bits max)</td></tr>
                <tr><td><strong>Calldata</strong></td><td>Durée de l'appel (lecture seule)</td><td>Très faible</td><td>Arguments d'une fonction <code>external</code> (économise la copie)</td></tr>
                <tr><td><strong>Memory</strong></td><td>Durée de la transaction</td><td>Faible puis quadratique</td><td>Tableaux temporaires, chaînes, copies de structs</td></tr>
                <tr><td><strong>Storage</strong></td><td>Permanente on-chain</td><td>Très élevé (20 000 gas <code>SSTORE</code> neuf)</td><td>Variables d'état (soldes, propriétaires, réserves AMM)</td></tr>
              </tbody>
            </table>
          </div>
          <h4>Mécanisme des frais EIP-1559</h4>
          <p>Depuis Londres (août 2021), chaque transaction paie : \\(\\text{Frais} = \\text{Gas Used} \\times (\\text{Base Fee} + \\text{Priority Fee})\\). La <strong>Base Fee</strong> est algorithmiquement ajustée bloc par bloc pour cibler 50% de remplissage et elle est <strong>systématiquement brûlée</strong> (ce qui rend l'ETH potentiellement déflationniste en période de forte activité). Le <strong>Priority Fee (tip)</strong> revient au validateur.</p>
        `,
        keyTakeaways: [
          'L\'EVM est déterministe : chaque nœud complet réexécute le bytecode pour vérifier le stateRoot final.',
          'Écrire dans le Storage persistant (SSTORE) est l\'opération la plus coûteuse : minimiser les écritures et utiliser calldata/events.',
          'EIP-1559 améliore la prévisibilité des frais et brûle la Base Fee en ETH.'
        ]
      },
      {
        id: 'm4-l2',
        title: '4.2 Cycle de vie d\'un Smart Contract & fondamentaux Solidity 0.8.x',
        duration: '1h30',
        contentHtml: `
          <p>Le cycle de vie professionnel d'un smart contract suit 6 étapes rigoureuses :</p>
          <ol>
            <li><strong>Rédaction</strong> en Solidity (<code>.sol</code>) avec spécification explicite (NatSpec) et pragma verrouillé (ex. <code>pragma solidity 0.8.24;</code> qui intègre nativement la protection anti-overflow/underflow).</li>
            <li><strong>Compilation</strong> via <code>solc</code> (ou Foundry) produisant deux artefacts : le <strong>bytecode</strong> (exécuté par l'EVM) et l'<strong>ABI</strong> (<em>Application Binary Interface</em>, contrat JSON permettant aux wallets/front-ends de savoir quelles fonctions appeler).</li>
            <li><strong>Tests locaux &amp; Fuzzing</strong> : tests unitaires, tests d'invariants et tests sur <em>fork mainnet</em> avec <strong>Foundry</strong> (<code>forge test --fork-url</code>).</li>
            <li><strong>Audit &amp; Bug Bounty</strong> : revue statique (Slither), revue humaine indépendante, vérification formelle si TVL critique.</li>
            <li><strong>Déploiement</strong> via transaction sans destinataire (<code>to = null</code>). Le contrat reçoit une adresse déterministe (fonction de <code>keccak256(deployer, nonce)</code> ou <code>CREATE2</code>).</li>
            <li><strong>Monitoring &amp; Gouvernance</strong> : émission d'<code>event</code> indexés (lus off-chain par The Graph), timelock admin, et éventuelle évolutivité via pattern <strong>Proxy UUPS</strong> (à utiliser avec précaution car introduit un risque de centralisation).</li>
          </ol>
          <h4>Standards essentiels Ethereum (ERCs)</h4>
          <ul>
            <li><strong>ERC-20</strong> : tokens fongibles (<code>balanceOf</code>, <code>transfer</code>, <code>approve</code>, <code>transferFrom</code>). Base des stablecoins, governance tokens et LP tokens.</li>
            <li><strong>ERC-721 / ERC-1155</strong> : tokens uniques (NFT) et multi-tokens semi-fongibles.</li>
            <li><strong>ERC-4626</strong> : standard des coffres de rendement tokenisés (<em>tokenized vaults</em> — utilisé par Morpho, Aave, Sky/sUSDS) pour une composabilité universelle.</li>
          </ul>
        `,
        keyTakeaways: [
          'L\'ABI décrit l\'interface externe ; le bytecode est ce qui vit de façon immuable sur la blockchain.',
          'Solidity ≥ 0.8.0 vérifie nativement les overflows/underflows arithmétiques.',
          'Un contrat déployé sans proxy est immuable : tester de façon exhaustive (unit + fuzz + invariant + fork) avant déploiement.'
        ]
      },
      {
        id: 'm4-l3',
        title: '4.3 Sécurité des Smart Contracts & vulnérabilités majeures',
        duration: '1h30',
        contentHtml: `
          <p>En DeFi, une seule ligne défaillante peut coûter des dizaines de millions de dollars en quelques secondes (exécution irréversible et atomique). Connaître les 5 vulnérabilités les plus fréquentes est obligatoire :</p>
          <ol>
            <li><strong>Reentrancy (ex. The DAO 2016 — 60 M$)</strong> : un contrat transfère de l'ETH avant de remettre à zéro le solde interne de l'utilisateur ; le contrat attaquant rappelle <code>withdraw()</code> dans sa fonction <code>receive()</code>. <em>Parade</em> : respecter strictement le pattern <strong>Checks → Effects → Interactions (CEI)</strong> et utiliser <code>ReentrancyGuard</code> d'OpenZeppelin.</li>
            <li><strong>DoS par appel externe (pattern Push vs Pull)</strong> : si une enchère rembourse directement l'ancien enchérisseur, un attaquant peut bloquer l'enchère entière en rejetant la réception d'ETH. <em>Parade</em> : pattern <strong>Pull-over-Push</strong> (enregistrer un crédit à retirer volontairement).</li>
            <li><strong>Manipulation d'oracle spot</strong> : utiliser le prix instantané d'une pool Uniswap comme oracle de collatéral permet à un attaquant de manipuler le prix via un <em>flash loan</em> dans le même bloc. <em>Parade</em> : utiliser Chainlink, Pyth ou un TWAP robuste sur plusieurs blocs.</li>
            <li><strong>Contrôle d'accès manquant / compromis</strong> : fonction <code>initialize()</code> ou <code>mint()</code> non protégée par <code>onlyOwner</code> / <code>AccessControl</code>, ou clé admin EOA unique. <em>Parade</em> : rôle RBAC strict + multisig Safe + Timelock.</li>
            <li><strong>Erreurs d'arrondi &amp; inflation attack (ERC-4626)</strong> : en Solidity, toutes les divisions entières arrondissent vers zéro. Toujours calculer l'avantage du protocole (arrondir les retraits vers le bas, les dépôts exigés vers le haut).</li>
          </ol>
        `,
        keyTakeaways: [
          'Toujours appliquer Checks-Effects-Interactions : vérifier les conditions, modifier l\'état interne, PUIS interagir avec un contrat externe.',
          'Ne jamais utiliser un prix spot AMM comme oracle de valorisation pour du crédit ou des liquidations.',
          'Préférer systématiquement les bibliothèques standard auditées (OpenZeppelin) à une implémentation cryptographique ou ERC maison.'
        ]
      },
      {
        id: 'm4-l4',
        title: '4.4 Architecture d\'un contrat DeFi réel : Anatomie d\'un AMM',
        duration: '1h30',
        contentHtml: `
          <p>Les protocoles majeurs comme Uniswap v2 séparent astucieusement leur code en deux couches :</p>
          <ul>
            <li><strong>Core (immuable, minimal, hyper-audité)</strong> : <code>UniswapV2Pair</code> détient les réserves, vérifie simplement l'invariant \\(x \\cdot y \\ge k\\) ajusté des frais à la fin de chaque swap, et mint/burn les LP tokens.</li>
            <li><strong>Periphery (ergonomique, remplaçable)</strong> : <code>UniswapV2Router</code> calcule les chemins multi-sauts, gère le wrapping WETH, vérifie le <code>amountOutMin</code> (protection anti-slippage) et la <code>deadline</code> (protection anti-transaction périmée dans la mempool).</li>
          </ul>
          <p>Retrouver dans le TP ci-dessous à la fois le <strong>contrat d'enchère décentralisée</strong> (exactement au programme de Dauphine-PSL) et le <strong>mini-AMM Constant Product</strong> inspiré de Uniswap v2, prêts à être collés dans <a href="https://remix.ethereum.org/" target="_blank" rel="noopener">Remix IDE</a> ou testés dans Foundry.</p>
        `,
        keyTakeaways: [
          'Séparer Core minimal (détention des fonds & invariants) et Periphery (UX & routage) réduit radicalement la surface d\'attaque.',
          'Tout swap utilisateur doit inclure un paramètre amountOutMin (slippage) et une deadline.'
        ]
      }
    ],
    lab: {
      title: 'TP 4 — Contrat d\'enchère décentralisée & Mini-AMM Constant Product (Solidity 0.8.24)',
      objective: 'Écrire, compiler dans Remix IDE (ou Foundry), déployer et tester deux contrats emblématiques du certificat Dauphine-PSL : DecentralizedAuction.sol (sécurisé Pull-over-Push) et SimpleAMM.sol.',
      duration: '2h',
      language: 'solidity',
      description: 'Copiez ces deux contrats dans Remix IDE (remix.ethereum.org), compilez en Solidity 0.8.24 et exécutez les scénarios d\'enchère et de swap sur Remix VM (local gratuit).',
      steps: [
        'Déployer DecentralizedAuction avec _durationSeconds = 120. Enchérir successivement depuis Account A (1 ETH) puis Account B (2 ETH).',
        'Vérifier que Account A ne reçoit PAS son ETH automatiquement, mais doit appeler withdraw() (protection anti-DoS + anti-Reentrancy CEI).',
        'Déployer ensuite SimpleAMM avec deux ERC-20 de test (ex. mockWETH et mockUSDC), ajouter 10 WETH / 30 000 USDC, puis appeler swapAForB(1e18, minOut) et comparer avec notre simulateur Labo DeFi !',
        'Bonus Foundry : écrire un test forge qui tente une réentrance sur withdraw() et vérifie qu\'elle échoue.'
      ],
      codeSnippet: `// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

/// @title Contrat d'enchère décentralisée (sécurisé CEI + Pull-over-Push)
contract DecentralizedAuction {
    address payable public immutable seller;
    uint256 public immutable endTime;

    address public highestBidder;
    uint256 public highestBid;
    bool public ended;

    // Pattern Pull-over-Push : les anciens enchérisseurs retirent eux-mêmes leurs fonds
    mapping(address => uint256) public pendingReturns;

    event HighestBidIncreased(address indexed bidder, uint256 amount);
    event AuctionEnded(address indexed winner, uint256 amount);

    error AuctionAlreadyEnded();
    error AuctionNotYetEnded();
    error BidNotHighEnough(uint256 currentHighest);
    error NothingToWithdraw();
    error TransferFailed();

    constructor(uint256 _durationSeconds) {
        seller = payable(msg.sender);
        endTime = block.timestamp + _durationSeconds;
    }

    function bid() external payable {
        if (block.timestamp >= endTime) revert AuctionAlreadyEnded();
        if (msg.value <= highestBid) revert BidNotHighEnough(highestBid);

        // Effects avant toute interaction externe
        if (highestBid != 0) {
            pendingReturns[highestBidder] += highestBid;
        }
        highestBidder = msg.sender;
        highestBid = msg.value;
        emit HighestBidIncreased(msg.sender, msg.value);
    }

    function withdraw() external returns (bool) {
        uint256 amount = pendingReturns[msg.sender];
        if (amount == 0) revert NothingToWithdraw();

        // Checks -> Effects (mise à 0 AVANT call) -> Interactions (anti-Reentrancy !)
        pendingReturns[msg.sender] = 0;
        (bool ok, ) = payable(msg.sender).call{value: amount}("");
        if (!ok) {
            pendingReturns[msg.sender] = amount;
            revert TransferFailed();
        }
        return true;
    }

    function finalize() external {
        if (block.timestamp < endTime) revert AuctionNotYetEnded();
        if (ended) revert AuctionAlreadyEnded();

        ended = true;
        emit AuctionEnded(highestBidder, highestBid);
        if (highestBid > 0) {
            (bool ok, ) = seller.call{value: highestBid}("");
            if (!ok) revert TransferFailed();
        }
    }
}

// ============================================================================
// Mini-AMM Constant Product (x * y = k, frais 0,3%) — exemple réel DeFi
// ============================================================================
interface IERC20Lite {
    function transfer(address to, uint256 amount) external returns (bool);
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
}

contract SimpleConstantProductAMM {
    IERC20Lite public immutable tokenA;
    IERC20Lite public immutable tokenB;

    uint256 public reserveA;
    uint256 public reserveB;

    event Swap(address indexed user, bool aForB, uint256 amountIn, uint256 amountOut);

    constructor(address _tokenA, address _tokenB) {
        tokenA = IERC20Lite(_tokenA);
        tokenB = IERC20Lite(_tokenB);
    }

    function addLiquidity(uint256 amountA, uint256 amountB) external {
        require(amountA > 0 && amountB > 0, "Zero amount");
        require(tokenA.transferFrom(msg.sender, address(this), amountA), "TF A");
        require(tokenB.transferFrom(msg.sender, address(this), amountB), "TF B");
        reserveA += amountA;
        reserveB += amountB;
    }

    function getAmountOut(uint256 amountIn, uint256 resIn, uint256 resOut) public pure returns (uint256) {
        require(amountIn > 0 && resIn > 0 && resOut > 0, "Invalid reserves");
        // Frais de 0,3% : 997 / 1000
        uint256 amountInWithFee = amountIn * 997;
        return (amountInWithFee * resOut) / (resIn * 1000 + amountInWithFee);
    }

    function swapAForB(uint256 amountIn, uint256 minAmountOut) external returns (uint256 amountOut) {
        amountOut = getAmountOut(amountIn, reserveA, reserveB);
        require(amountOut >= minAmountOut, "Slippage exceeded");

        // Mise à jour des réserves (invariant k ne peut que croître grâce aux frais)
        uint256 kBefore = reserveA * reserveB;
        reserveA += amountIn;
        reserveB -= amountOut;
        require(reserveA * reserveB >= kBefore, "Invariant broken");

        require(tokenA.transferFrom(msg.sender, address(this), amountIn), "TF A");
        require(tokenB.transfer(msg.sender, amountOut), "TF B");
        emit Swap(msg.sender, true, amountIn, amountOut);
    }
}`,
      solutionNotes: 'Attention pour une version de production : (1) SimpleConstantProductAMM n\'émet pas de LP tokens (shares) et ne vérifie pas la parité lors des dépôts suivants ; (2) il utilise transfer/transferFrom au lieu de SafeERC20 ; (3) il devrait inclure un ReentrancyGuard et un paramètre deadline. Regardez Cyfrin Updraft (Foundry Full Course) pour passer ce prototype en niveau audit industriel.'
    },
    resources: [
      { id: 'm4-r1', title: 'Cyfrin Updraft — Solidity, Foundry & Smart Contract Security', provider: 'Cyfrin (Patrick Collins)', type: 'Plateforme Cours', lang: 'EN', duration: '30h+ (100% gratuit)', url: 'https://updraft.cyfrin.io/', description: 'La meilleure plateforme gratuite au monde pour devenir développeur/auditeur Solidity & DeFi.' },
      { id: 'm4-r2', title: 'Mastering Ethereum (Open Source)', provider: 'Antonopoulos & Wood (GitHub)', type: 'Livre gratuit', lang: 'EN', duration: 'Référence', url: 'https://github.com/ethereumbook/ethereumbook', description: 'Architecture complète de l\'EVM, transactions, tokens ERC-20/721, sécurité et oracles.' },
      { id: 'm4-r3', title: 'Solidity by Example — Patterns concis & DeFi', provider: 'Solidity by Example', type: 'Exemples Code', lang: 'EN', duration: '2h', url: 'https://solidity-by-example.org/', description: 'Fiches claires de code Solidity commenté : mappings, delegatecall, proxy, CPAMM, Flash Loans, ERC-4626.' },
      { id: 'm4-r4', title: 'SpeedRunEthereum — Défis full-stack pratiques', provider: 'BuidlGuidl', type: 'Challenges', lang: 'EN', duration: '8h', url: 'https://speedrunethereum.com/', description: 'Construisez un DEX, un staking app et un token vendor sur Scaffold-ETH 2.' },
      { id: 'm4-r5', title: 'CryptoZombies — Apprendre Solidity en jouant', provider: 'Loom Network', type: 'Interactif', lang: 'EN/FR', duration: '4h', url: 'https://cryptozombies.io/', description: 'Excellent démarrage gamifié en français pour maîtriser la syntaxe Solidity.' },
      { id: 'm4-r6', title: 'Remix IDE — Compilateur Solidity dans le navigateur', provider: 'Ethereum Foundation', type: 'Outil en ligne', lang: 'EN', duration: 'Illimité', url: 'https://remix.ethereum.org/', description: 'Aucun téléchargement requis pour tester le TP 4 (enchère + mini-AMM) immédiatement.' },
      { id: 'm4-r7', title: 'Foundry Book (forge, cast, anvil)', provider: 'Paradigm', type: 'Doc technique', lang: 'EN', duration: 'Référence', url: 'https://book.getfoundry.sh/', description: 'L\'outil professionnel incontournable pour compiler, tester et fuzzer des contrats DeFi en Solidity.' },
      { id: 'm4-r8', title: 'EVM Codes — Référence interactive des opcodes & gas', provider: 'EVM.codes', type: 'Référence', lang: 'EN', duration: 'Exploration', url: 'https://www.evm.codes/', description: 'Explorez chaque instruction EVM (SSTORE, CALL, DELEGATECALL) et son coût exact en gas.' },
      { id: 'm4-r9', title: 'OpenZeppelin Contracts Docs & Ethernaut Wargame', provider: 'OpenZeppelin', type: 'Sécurité', lang: 'EN', duration: '6h', url: 'https://ethernaut.openzeppelin.com/', description: 'Jeu de capture-the-flag culte pour apprendre à exploiter puis corriger reentrancy, overflow et access control.' }
    ],
    quiz: [
      {
        question: 'Quelle zone de données de l\'EVM est la plus coûteuse en Gas à modifier ?',
        options: ['Stack', 'Calldata', 'Memory', 'Storage persistant (SSTORE)'],
        correctIndex: 3,
        explanation: 'Écrire dans le Storage modifie l\'état mondial répliqué sur tous les nœuds Ethereum : initialiser un slot à une valeur non nulle coûte 20 000 gas.'
      },
      {
        question: 'Quel principe de codage bloque directement une attaque de type Reentrancy (comme The DAO) ?',
        options: [
          'Stocker toutes les variables en private',
          'Checks-Effects-Interactions (mettre à jour le solde AVANT l\'appel externe)',
          'Remplacer uint256 par uint8',
          'Utiliser uniquement tx.origin'
        ],
        correctIndex: 1,
        explanation: 'En remettant pendingReturns[msg.sender] = 0 avant .call{value: amount}(""), tout appel réentrant lira un solde nul et sera rejeté.'
      },
      {
        question: 'Pourquoi le pattern Pull-over-Push est-il privilégié dans un contrat d\'enchère décentralisée ?',
        options: [
          'Pour supprimer l\'usage des events Solidity',
          'Pour empêcher un enchérisseur malveillant de bloquer l\'enchère entière en refusant le remboursement',
          'Pour réduire le nombre de décimales de l\'ETH',
          'Pour contourner EIP-1559'
        ],
        correctIndex: 1,
        explanation: 'Si le contrat rembourse automatiquement l\'ancien enchérisseur, un smart contract malveillant dont receive() revert bloquerait toutes les enchères suivantes (DoS).'
      },
      {
        question: 'Que devient la Base Fee payée par les utilisateurs depuis EIP-1559 ?',
        options: [
          'Elle est intégralement versée au mineur / validateur',
          'Elle est brûlée (retirée définitivement de l\'offre circulante en ETH)',
          'Elle est reversée à la Ethereum Foundation',
          'Elle est conservée dans le smart contract appelé'
        ],
        correctIndex: 1,
        explanation: 'Seul le Priority Fee (tip) revient au validateur ; la Base Fee est brûlée, réduisant l\'inflation nette (voire rendant l\'ETH déflationniste).'
      },
      {
        question: 'À quoi sert le paramètre minAmountOut dans un swap DeFi (ex. Uniswap) ?',
        options: [
          'À payer moins de gas sur L1',
          'À protéger l\'utilisateur contre un slippage excessif ou une attaque sandwich',
          'À autoriser les flash loans',
          'À convertir des ERC-721 en ERC-20'
        ],
        correctIndex: 1,
        explanation: 'Si le prix évolue défavorablement entre l\'envoi et le minage (front-running/sandwich), le contrat annule la transaction (revert) plutôt que d\'exécuter à un prix dégradé.'
      },
      {
        question: 'Pourquoi est-il dangereux d\'utiliser tx.origin pour vérifier l\'autorisation d\'un utilisateur ?',
        options: [
          'Parce qu\'il consomme 500 000 gas',
          'Parce qu\'il expose le contrat au phishing via un contrat intermédiaire (contrairement à msg.sender)',
          'Parce qu\'il retourne toujours l\'adresse zéro',
          'Parce qu\'il est réservé aux NFT'
        ],
        correctIndex: 1,
        explanation: 'Si un propriétaire interagit avec un contrat malveillant qui appelle votre contrat, tx.origin reste l\'adresse du propriétaire alors que msg.sender désigne bien le contrat attaquant.'
      }
    ]
  },

  {
    id: 'm5',
    number: 5,
    title: 'Économie des tokens (Tokenomics)',
    shortTitle: 'Tokenomics & DAO',
    hours: 3,
    sessions: '1 × 3h',
    dauphineRef: 'Stéphane Coquet (Co-founder @ Atlendis)',
    level: 'Stratégique',
    category: 'finance',
    summary: 'Concevoir et auditer l\'économie d\'un token : taxonomie, dynamique d\'offre (vesting, FDV, inflation), théorie des jeux & incitations (veTokens, fee switch), et mécanismes de gouvernance décentralisée (DAO).',
    objectives: [
      'Classifier précisément un token (Utility, Governance, Security, Payment, LP, veToken, Soulbound).',
      'Calculer et critiquer l\'offre circulante, la FDV, les calendriers de cliff/vesting et le risque de dilution.',
      'Analyser les mécanismes d\'alignement économique (modèle veCRV, burn, partage de revenus, lutte contre le capital mercenaire).',
      'Évaluer la robustesse d\'une gouvernance DAO (Snapshot vs Governor on-chain, timelock, quorum, attaques par flash loan / bribery).'
    ],
    lessons: [
      {
        id: 'm5-l1',
        title: '5.1 Taxonomie des tokens & dynamique d\'offre (FDV vs Market Cap)',
        duration: '1h',
        contentHtml: `
          <p>Un token n'est pas nécessairement une « action numérique ». L'ingénierie des tokens (<em>Token Engineering</em>) distingue plusieurs fonctions économiques qui déterminent à la fois sa valeur et sa qualification juridique (MiCA) :</p>
          <ul>
            <li><strong>Payment / Settlement token</strong> : BTC, ETH, stablecoins (moyen d'échange, unité de compte, gas).</li>
            <li><strong>Utility token</strong> : accès à un service ou paiement d'une ressource réseau (LINK pour les données oracle, FIL pour le stockage).</li>
            <li><strong>Governance token</strong> : droit de vote sur les paramètres ou la trésorerie d'un protocole (UNI, AAVE, ENS).</li>
            <li><strong>LP / Receipt token</strong> : preuve de dépôt dans une pool ou un coffre (aTokens, UNI-V2, wstETH, ERC-4626).</li>
            <li><strong>Vote-Escrowed (veToken)</strong> : token non transférable obtenu en verrouillant un jeton liquide sur une durée choisie (jusqu'à 4 ans chez Curve : <code>veCRV</code>).</li>
            <li><strong>Security token</strong> : représentation on-chain d'un instrument financier classique (action, obligation, part de fonds — ERC-3643).</li>
          </ul>
          <h4>Métriques clés d'offre &amp; piège de la FDV</h4>
          <p class="formula-block">\\[\\text{Market Cap} = P \\times \\text{Circulating Supply} \\qquad \\text{FDV} = P \\times \\text{Max Supply}\\]</p>
          <p>Le ratio <em>Low Float / High FDV</em> (ex. 10% en circulation, 90% bloqués chez l'équipe et les VCs) crée une pression vendeuse structurelle lors des <strong>cliffs</strong> (fin de blocage initial, souvent 12 mois) et des <strong>vestings</strong> linéaires (24 à 48 mois). Toujours analyser la courbe d'<em>unlock</em> sur 24 mois avant toute évaluation.</p>
        `,
        keyTakeaways: [
          'Market Cap ne dit qu\'une partie de la vérité : toujours comparer avec la FDV et le calendrier d\'unlock des 12-24 prochains mois.',
          'Des émissions inflationnistes non compensées par une demande réelle diluent les détenteurs (effet "liquidity mining mercenaire").'
        ]
      },
      {
        id: 'm5-l2',
        title: '5.2 Mechanism Design, incitations & capture de valeur',
        duration: '1h',
        contentHtml: `
          <p>Le <strong>Mechanism Design</strong> est la « théorie des jeux inversée » : concevoir les règles d'un protocole pour que des acteurs rationnels et égoïstes maximisent naturellement la santé collective du système (équilibre de Nash souhaitable).</p>
          <h4>Le dilemme du Liquidity Mining mercenaire</h4>
          <p>Distribuer massivement un token gratuit pour attirer de la TVL (<em>Yield Farming</em>) produit des capitaux mercenaires : ils déposent, revendent immédiatement la récompense sur le marché et partent dès que l'APR baisse. Pour aligner le long terme, les protocoles DeFi matures emploient :</p>
          <ul>
            <li><strong>Modèle veToken (Curve / Balancer / Pendle)</strong> : verrouiller son token pour voter la distribution des émissions vers des pools précises et capter une part des frais de trading. A engendré les <em>Curve Wars</em> (Convex, marchés de pot-de-vin / <em>bribes</em> transparents via Votium).</li>
            <li><strong>Buyback &amp; Burn / Fee Switch</strong> : affecter une fraction des revenus réels (<em>Real Yield</em>) au rachat/destruction de tokens ou à la distribution aux stakers (ex. Maker/Sky, Hyperliquid, Aave Umbrella/safety module). Attention toutefois à la qualification juridique potentielle en titre financier aux États-Unis (Howey Test).</li>
            <li><strong>Staking utilitaire / Work token</strong> : verrouiller un token comme collatéral slashable pour fournir un service au réseau (ex. indexeurs The Graph, validateurs Chainlink).</li>
          </ul>
        `,
        keyTakeaways: [
          'Distinguer le rendement inflationniste (émission de nouveaux tokens) du Real Yield (revenus payés par des utilisateurs réels).',
          'Le modèle veToken transforme la pression vendeuse en verrouillage long terme mais peut favoriser la concentration via des méta-protocoles (Convex).'
        ]
      },
      {
        id: 'm5-l3',
        title: '5.3 Gouvernance par les tokens & sécurité des DAOs',
        duration: '1h',
        contentHtml: `
          <p>Une <strong>DAO (Decentralized Autonomous Organization)</strong> permet de piloter un protocole sans PDG : choix des paramètres de risque, allocation de la trésorerie, mises à niveau des contrats.</p>
          <div class="overflow-x-auto my-4">
            <table class="min-w-full">
              <thead><tr><th>Modèle de vote</th><th>Exécution</th><th>Coût gas</th><th>Exemples &amp; limites</th></tr></thead>
              <tbody>
                <tr><td><strong>Off-chain signé (Snapshot)</strong></td><td>Signature EIP-712, pas d'exécution directe</td><td>Gratuit (0 gas)</td><td>Consultation rapide, mais dépend d'un multisig pour exécuter</td></tr>
                <tr><td><strong>On-chain (OpenZeppelin Governor)</strong></td><td>Vote + exécution directe sur smart contract après <strong>Timelock</strong></td><td>Coût gas (délégation conseillée)</td><td>Trustless (Uniswap, Compound, Arbitrum). Le Timelock (2-7j) permet aux utilisateurs de sortir si une proposition hostile passe</td></tr>
              </tbody>
            </table>
          </div>
          <h4>Vecteurs d'attaque de gouvernance</h4>
          <ul>
            <li><strong>Attaque par Flash Loan</strong> : emprunter 10 M$ de tokens de gouvernance en 1 bloc pour passer un vote malveillant. <em>Parade</em> : prendre un snapshot du pouvoir de vote à un bloc passé (<code>ERC20Votes.getPastVotes</code>).</li>
            <li><strong>Apathie des votants &amp; capture par faible quorum</strong> (ex. attaque Beanstalk 2022, Tornado Cash 2023). <em>Parade</em> : délégation, quorum dynamique, Timelock, conseil de sécurité d'urgence (Security Council).</li>
            <li><strong>Ploutocratie (1 token = 1 vote)</strong> : alternatives explorées telles que le <strong>vote quadratique</strong> (coût \\(n^2\\) pour \\(n\\) voix) ou la gouvernance bicamérale (ex. Optimism : <em>Token House</em> + <em>Citizens' House</em> non transférable).</li>
          </ul>
        `,
        keyTakeaways: [
          'Un vote on-chain sans Timelock ni snapshot historique des soldes est vulnérable à un détournement instantané de trésorerie.',
          'La gouvernance doit rester "minimisée" : ne soumettre au vote que les paramètres réellement critiques.'
        ]
      }
    ],
    lab: {
      title: 'TP 5 — Audit Tokenomics professionnel en 10 critères',
      objective: 'Produire une note d\'analyse investisseur / risque critique sur un protocole DeFi réel (au choix : UNI, AAVE, CRV, MORPHO ou PENDLE).',
      duration: '1h',
      language: 'markdown',
      description: 'À l\'aide de DefiLlama, TokenUnlocks et de la documentation officielle du protocole choisi, remplissez cette grille professionnelle d\'audit tokenomics.',
      steps: [
        'Relever Market Cap, FDV, ratio Float/FDV et TVL sur DefiLlama.',
        'Identifier les 3 prochains unlocks majeurs (équipe, investisseurs, écosystème) et leur impact mensuel sur la supply circulante.',
        'Évaluer la capture de valeur : le token reçoit-il des revenus réels (Real Yield), une utilité obligatoire, ou uniquement un droit de vote ?',
        'Analyser la gouvernance : quorum actuel, répartition des top 10 votants, durée du Timelock, présence d\'un Security Council.'
      ],
      codeSnippet: `# Grille d'audit Tokenomics (à copier dans vos notes ou votre Whitepaper V1)
1. Protocole analysé        : [Ex. Aave / Pendle / Curve]
2. Catégorie du token       : [Governance / Utility / veToken / Work]
3. Circulating / Max Supply : [X / Y] -> Float = [X/Y %]
4. FDV / Market Cap ratio   : [Ex. 1.2x = sain | 8.0x = forte dilution à venir]
5. Allocation Insider       : [Équipe + VCs < 30% ? | > 50% ?]
6. Calendrier Cliff/Vesting : [Durée + date du prochain unlock majeur]
7. Sources de revenus réels : [Fees annualisées (DefiLlama) vs Émissions distribuées]
8. Mécanisme de rétention   : [ve-lock / staking slashable / buyback / aucun]
9. Gouvernance & sécurité   : [Snapshot / On-chain Governor | Timelock = X jours | Quorum]
10. Score global & Verdict  : [__/10 + thèse haussière & 2 risques majeurs]`,
      solutionNotes: 'Un protocole sain présente généralement un ratio revenus/émissions > 1 (protocole rentable sans subvention inflationniste), un float significatif (> 50-60%), des unlocks progressifs sans falaise brutale, et un Timelock on-chain ≥ 48h.'
    },
    resources: [
      { id: 'm5-r1', title: 'Token Engineering Academy — TE Fundamentals (Gratuit)', provider: 'Token Engineering Academy', type: 'Cours + Certif', lang: 'EN', duration: '20h (au choix)', url: 'https://tokenengineering.net/', description: 'La référence internationale gratuite pour l\'ingénierie des tokens, théorie des jeux et modélisation d\'incitations.' },
      { id: 'm5-r2', title: 'Berkeley DeFi MOOC — Tokenomics & Governance', provider: 'UC Berkeley RDI', type: 'Cours Univ.', lang: 'EN', duration: '2h', url: 'https://defi-learning.org/', description: 'Cours académiques et slides dédiés à la gouvernance on-chain, DAOs et incitations.' },
      { id: 'm5-r3', title: 'Vitalik Buterin — Essays on Crypto Economics & Governance', provider: 'vitalik.eth.limo', type: 'Essais', lang: 'EN', duration: '2h', url: 'https://vitalik.eth.limo/', description: 'Analyses fondatrices sur le vote quadratique, la gouvernance coin-voting et la capture de valeur.' },
      { id: 'm5-r4', title: 'OpenZeppelin Governance Documentation (Governor & Timelock)', provider: 'OpenZeppelin', type: 'Doc technique', lang: 'EN', duration: '45 min', url: 'https://docs.openzeppelin.com/contracts/5.x/governance', description: 'Implémentation industrielle standard du vote on-chain sécurisé (ERC20Votes, quorum, TimelockController).' },
      { id: 'm5-r5', title: 'Dune Analytics — Dashboards on-chain en libre accès', provider: 'Dune', type: 'Data Live', lang: 'EN', duration: 'Exploration', url: 'https://dune.com/', description: 'Inspectez en SQL la distribution réelle des holders, les volumes et la participation aux votes DAO.' }
    ],
    quiz: [
      {
        question: 'Qu\'indique un ratio FDV / Market Cap très élevé (par exemple 10x) sur un nouveau token ?',
        options: [
          'Que le token est déjà totalement distribué au public',
          'Que seulement 10% des tokens sont en circulation et qu\'une forte dilution future (unlocks) pèse sur le prix',
          'Que le protocole génère 10x plus de revenus que ses concurrents',
          'Que la gouvernance est immunisée aux attaques'
        ],
        correctIndex: 1,
        explanation: 'Un faible flottant (low float) couplé à une FDV élevée signifie que 90% de l\'offre reste à libérer dans les mois/années suivantes (pressions vendeuses potentielles).'
      },
      {
        question: 'Comment le modèle ERC20Votes (utilisé par OpenZeppelin Governor) empêche-t-il une attaque de gouvernance par Flash Loan ?',
        options: [
          'En interdisant tout emprunt sur Ethereum',
          'En mesurant le pouvoir de vote à un bloc passé (snapshot historique) plutôt qu\'au solde instantané du bloc courant',
          'En limitant le prix du token à 1 $',
          'En obligeant un KYC papier'
        ],
        correctIndex: 1,
        explanation: 'Un flash loan est emprunté et remboursé dans la même transaction. Il ne modifie jamais le solde enregistré au bloc passé utilisé pour le snapshot de vote.'
      },
      {
        question: 'Quel est le rôle principal d\'un Timelock (délai de 2 à 7 jours) après l\'adoption d\'une proposition DAO ?',
        options: [
          'Augmenter le rendement du staking',
          'Laisser le temps aux utilisateurs de vérifier la modification et de retirer leurs fonds (exit) si une décision malveillante passe',
          'Brûler les frais de gas',
          'Remplacer les oracles Chainlink'
        ],
        correctIndex: 1,
        explanation: 'Le Timelock crée une fenêtre de sécurité transparente permettant la réaction communautaire ou la sortie des capitaux avant exécution effective.'
      },
      {
        question: 'Quelle innovation introduite par Curve Finance (modèle veCRV) a inspiré des dizaines de protocoles DeFi ?',
        options: [
          'Les transactions anonymes sans clé',
          'Le verrouillage temporel non transférable donnant un pouvoir de vote accru et un boost sur les émissions/frais',
          'La suppression complète des smart contracts',
          'Le minage Proof-of-Work sur navigateur'
        ],
        correctIndex: 1,
        explanation: 'Plus la durée de verrouillage (jusqu\'à 4 ans) est longue, plus l\'utilisateur obtient de veCRV, alignant le pouvoir de gouvernance avec l\'horizon d\'investissement.'
      },
      {
        question: 'Que désigne l\'expression "Real Yield" en tokenomics ?',
        options: [
          'Un APR de 1 000% payé en nouveaux tokens fraîchement imprimés',
          'Des rendements financés par de vrais frais d\'utilisation du protocole (swaps, intérêts d\'emprunt) plutôt que par inflation du token',
          'Le taux directeur de la BCE',
          'Un airdrop marketing ponctuel'
        ],
        correctIndex: 1,
        explanation: 'Le Real Yield provient de cash-flows économiques réels payés par les clients du protocole, contrairement aux subventions inflationnistes insoutenables.'
      }
    ]
  }
];
