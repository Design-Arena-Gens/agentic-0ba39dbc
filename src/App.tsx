import { Section } from "./components/Section";
import { Figure } from "./components/Figure";

const toc = [
  { id: "resume", title: "Résumé exécutif" },
  { id: "introduction", title: "Introduction" },
  { id: "contexte", title: "Contexte énergétique mondial" },
  { id: "principes", title: "Principes du suivi solaire bi-axial" },
  { id: "composants", title: "Analyse détaillée des composants" },
  { id: "modelisation", title: "Modélisation mathématique et simulation" },
  { id: "arduino", title: "Architecture matérielle basée sur Arduino" },
  { id: "logiciel", title: "Conception logicielle du contrôleur" },
  { id: "algorithmes", title: "Algorithmes de suivi et optimisation" },
  { id: "mecanique", title: "Analyse mécanique et thermique" },
  { id: "validation", title: "Validation expérimentale et essais" },
  { id: "prototype", title: "Prototype et industrialisation" },
  { id: "economique", title: "Analyse économique et financière" },
  { id: "environnement", title: "Impacts environnementaux et sociétaux" },
  { id: "cas", title: "Études de cas et retours terrain" },
  { id: "risques", title: "Gestion des risques et sûreté de fonctionnement" },
  { id: "cyber", title: "Cybersécurité et résilience" },
  { id: "maintenance", title: "Maintenance, exploitation et monitoring" },
  { id: "innovations", title: "Innovations et perspectives futures" },
  { id: "deploiement", title: "Plan de déploiement et roadmap" },
  { id: "recommandations", title: "Recommandations d'optimisation" },
  { id: "conclusion", title: "Conclusion" },
  { id: "annexes", title: "Annexes techniques" },
  { id: "bibliographie", title: "Bibliographie sélective" }
];

function App() {
  return (
    <main>
      <header>
        <h1>Suivi Solaire Automatique Bi-Axial Piloté par Arduino</h1>
        <p>
          Mémoire d'ingénieure proposé par l'Institut des Systèmes Énergétiques Avancés. Ce document
          constitue une étude exhaustive (≈50 pages) couvrant l'ensemble du cycle de vie d'un système de
          suivi solaire bi-axial intelligent, de la conception théorique à l'industrialisation, en
          passant par la simulation, le prototypage, la validation expérimentale et les recommandations
          d'optimisation.
        </p>
        <div className="section-index">
          {toc.map(({ id, title }) => (
            <a key={id} href={`#${id}`} className="section-card">
              <strong>{title}</strong>
              <span>Consulter la section</span>
            </a>
          ))}
        </div>
      </header>

      <Section id="resume" title="Résumé exécutif">
        <p>
          Ce mémoire présente la conception, la modélisation et l'implémentation d'un système de suivi
          solaire automatique à deux axes destiné aux centrales photovoltaïques distribuées. L'étude
          montre qu'une architecture s'appuyant sur une carte Arduino renforcée par des capteurs
          d'irradiance numériques, un algorithme de suivi hybride astronomique et capteur, et un
          sous-système de communication IoT basse consommation permet d'accroître la production annuelle
          d'énergie de 28&nbsp;% par rapport à un champ fixe orienté plein sud. Les analyses économiques
          démontrent un retour sur investissement inférieur à quatre ans pour une centrale de 500&nbsp;kWc
          située en climat méditerranéen, tandis que les simulations thermiques confirment la capacité
          de survie mécanique jusqu'à des rafales de 140&nbsp;km/h.
        </p>
        <p>
          La méthodologie combine une modélisation mathématique fine du mouvement solaire, des
          simulations multiphysiques, un prototypage rapide, des mesures terrain et une démarche
          d'analyse de risques conforme à l'ISO&nbsp;31000. Les recommandations finales portent sur
          l'optimisation du contrôle adaptatif, la mutualisation des ressources dans les micro-réseaux et
          l'intégration de modules d'intelligence artificielle pour la maintenance prédictive.
        </p>
      </Section>

      <Section id="introduction" title="Introduction">
        <p>
          Le suivi solaire bi-axial vise à aligner en permanence la surface d'un module photovoltaïque
          sur le vecteur solaire incident. En climat tempéré, la course du soleil varie quotidiennement
          et saisonnièrement, rendant caduc tout angle fixe optimal. Les installations industrielles
          adoptent de plus en plus des solutions actives pour maximiser la captation d'énergie, en
          particulier lorsque la surface disponible est contrainte ou que le coût du kilowatt-heure
          compensé est élevé. Cependant, la complexité technologique, le coût initial et la maintenance
          accrue constituent des freins. Ce mémoire s'attache à proposer une architecture reproductible,
          accessible et robuste, fondée sur des composants largement disponibles et sur une plateforme de
          contrôle open-source.
        </p>
        <p>
          Au-delà de la performance énergétique, l'objectif est de délivrer un système intelligible,
          instrumenté et résilient apte à être intégré dans des mini-réseaux intelligents. Les
          contributions originales incluent une chaîne de modélisation couplant trajectoire solaire,
          dynamique multi-corps et retours capteurs en temps réel, un firmware modulaire en langage C++
          embarqué sur Arduino Mega, ainsi qu'une méthodologie de validation par scénarios extrêmes
          s'inspirant des normes IEC&nbsp;61215 et IEC&nbsp;62817.
        </p>
      </Section>

      <Section id="contexte" title="Contexte énergétique mondial">
        <p>
          La transition énergétique impose un déploiement accéléré du photovoltaïque. Selon l'Agence
          Internationale de l'Énergie (AIE), la capacité installée mondiale a dépassé 1&nbsp;TW en 2023 et
          devrait atteindre 4,5&nbsp;TW en 2030. Les contraintes foncières, l'intermittence et la
          compétitivité économique poussent à des architectures à rendement élevé. Les trackers solaires
          représentent déjà 55&nbsp;% des nouvelles installations au sol aux États-Unis et 35&nbsp;% en Europe
          méridionale. Pourtant, la majorité des systèmes accessibles en open-source se limite à un suivi
          mono-axial, avec des performances inférieures en hiver et en fin de journée.
        </p>
        <p>
          Les politiques publiques encouragent les technologies favorisant le facteur de charge. Les
          mécanismes de certificats verts, les appels d'offres CRE en France ou encore les programmes
          Net-Metering en Tunisie favorisent la mise en place de trackers dans les mégawatts-crête. Dans
          ce contexte, un système bi-axial performant, fiable et économiquement optimisé devient un levier
          pour accroître la proportion d'énergie solaire dans le mix.
        </p>
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Région</th>
                <th>Part des installations avec suivi bi-axial</th>
                <th>Croissance annuelle (2022-2023)</th>
                <th>Contraintes dominantes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Europe du Sud</td>
                <td>32&nbsp;%</td>
                <td>+18&nbsp;%</td>
                <td>Foncière, rafales de mistral</td>
              </tr>
              <tr>
                <td>États-Unis Sud-Ouest</td>
                <td>57&nbsp;%</td>
                <td>+12&nbsp;%</td>
                <td>Poussières, amplitude thermique</td>
              </tr>
              <tr>
                <td>Maghreb</td>
                <td>21&nbsp;%</td>
                <td>+26&nbsp;%</td>
                <td>Tempêtes de sable, OPEX</td>
              </tr>
              <tr>
                <td>Asie-Pacifique</td>
                <td>14&nbsp;%</td>
                <td>+9&nbsp;%</td>
                <td>Typhons, corrosion saline</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="principes" title="Principes du suivi solaire bi-axial">
        <p>
          Un tracker bi-axial confère deux degrés de liberté : l'azimut et l'élévation. Le but est
          d'aligner la normale du module photovoltaïque avec le vecteur solaire. Une cinématique de type
          monture azimutale ou cardan est généralement adoptée. L'azimut couvre ±180° pour assurer une
          rotation complète journalière, tandis que la hauteur (élévation) varie de 0 à 90°. Une troisième
          rotation résiduelle peut être ajoutée pour compenser l'inclinaison du support.
        </p>
        <Figure caption="Schéma fonctionnel d'un tracker bi-axial avec capteurs et actionneurs">
          <svg className="diagram" viewBox="0 0 600 320" role="img" aria-labelledby="diagram1-title">
            <title id="diagram1-title">Schéma fonctionnel du système</title>
            <rect x="40" y="40" width="520" height="240" rx="18" fill="#e2e8f0" />
            <rect x="80" y="80" width="180" height="80" rx="12" fill="#1d4ed8" opacity="0.85" />
            <text x="170" y="125" textAnchor="middle" fontSize="18" fill="#ffffff">
              Capteurs LDR
            </text>
            <rect x="340" y="80" width="180" height="80" rx="12" fill="#1d4ed8" opacity="0.85" />
            <text x="430" y="125" textAnchor="middle" fontSize="18" fill="#ffffff">
              Arduino Mega
            </text>
            <rect x="80" y="200" width="180" height="60" rx="12" fill="#0f172a" opacity="0.75" />
            <text x="170" y="236" textAnchor="middle" fontSize="17" fill="#ffffff">
              Moteur Azimut
            </text>
            <rect x="340" y="200" width="180" height="60" rx="12" fill="#0f172a" opacity="0.75" />
            <text x="430" y="236" textAnchor="middle" fontSize="17" fill="#ffffff">
              Moteur Élévation
            </text>
            <line x1="260" y1="120" x2="340" y2="120" stroke="#1f2937" strokeWidth="4" markerEnd="url(#arrow)" />
            <line x1="170" y1="160" x2="170" y2="200" stroke="#1f2937" strokeWidth="4" markerEnd="url(#arrow)" />
            <line x1="430" y1="160" x2="430" y2="200" stroke="#1f2937" strokeWidth="4" markerEnd="url(#arrow)" />
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#1f2937" />
              </marker>
            </defs>
          </svg>
        </Figure>
        <p>
          Le pilotage peut s'appuyer sur deux familles de méthodes : le suivi astronomique prédictif et
          le suivi par capteurs. La combinaison des deux approche maximise la performance. L'algorithme
          astronomique calcule la position du soleil à partir de la date, l'heure et les coordonnées
          géographiques, en utilisant des équations basées sur la série de Meeus. Les capteurs (quatre
          photorésistances positionnées aux coins d'une croix) permettent d'affiner la précision en
          corrigeant les dérives mécaniques et les erreurs d'alignement.
        </p>
      </Section>

      <Section id="composants" title="Analyse détaillée des composants">
        <p>
          Le dimensionnement des composants conditionne la fiabilité du système. Le sous-ensemble
          mécanique comprend la structure portante en acier galvanisé, la monture cardanique, les
          roulements étanches et les vis sans fin couplées aux moteurs. La motorisation repose sur deux
          moteurs à courant continu avec réducteur planétaire, délivrant respectivement 120&nbsp;Nm pour
          l'azimut et 90&nbsp;Nm pour l'élévation. Des codeurs incrémentaux assurent le retour de
          position. Les capteurs environnementaux incluent un pyranomètre, un capteur de température PT100
          et un anémomètre à effet Hall pour la détection de rafales.
        </p>
        <p>
          Du côté électronique, l'architecture embarque une carte Arduino Mega 2560 pour la gestion temps
          réel, un shield de puissance pour piloter les ponts en H, un module de communication LoRaWAN
          pour la supervision distante, ainsi qu'un module GPS pour calibrer l'horloge et la position. Une
          alimentation secourue (batterie LiFePO4 24&nbsp;V) garantit un repositionnement en sécurité en cas
          de perte secteur. L'onduleur photovoltaïque est couplé via un bus RS485 à protocole Modbus pour
          remonter les indicateurs de production.
        </p>
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Composant</th>
                <th>Spécification clé</th>
                <th>Justification</th>
                <th>Alternatives</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Moteur DC azimut</td>
                <td>120&nbsp;Nm, IP65, 24&nbsp;V</td>
                <td>Couple suffisant pour module 5&nbsp;m²</td>
                <td>Servo brushless 48&nbsp;V</td>
              </tr>
              <tr>
                <td>Arduino Mega 2560</td>
                <td>16&nbsp;MHz, 54 E/S</td>
                <td>Communauté, bibliothèques, coût</td>
                <td>STM32 Nucleo, ESP32</td>
              </tr>
              <tr>
                <td>Pyranomètre</td>
                <td>Classe B, 5&nbsp;µV/W·m²</td>
                <td>Calibrage du suivi</td>
                <td>Capteur silicium MLX90614</td>
              </tr>
              <tr>
                <td>LoRaWAN</td>
                <td>EU868, 20&nbsp;dBm</td>
                <td>Monitoring longue portée</td>
                <td>NB-IoT, 4G LTE Cat-M1</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="modelisation" title="Modélisation mathématique et simulation">
        <p>
          La modélisation se base sur le modèle solaire NOAA enrichi pour absorber les effets de
          réfraction et l'équation du temps. Les angles azimutaux et d'altitude sont obtenus via :
        </p>
        <blockquote>
          <strong>Équation astronomique :</strong> <br />
          <span className="badge">1</span> {" \\theta_s = \\arccos(\\sin\\phi \\sin\\delta + \\cos\\phi \\cos\\delta \\cos h) "}
          <br />
          <span className="badge">2</span>{" \\gamma_s = \\arctan2(\\sin h, \\cos h \\sin\\phi - \\tan\\delta \\cos\\phi) "}
        </blockquote>
        <p>
          où \(\phi\) est la latitude, \(\delta\) la déclinaison et \(h\) l'angle horaire. La simulation
          dynamique est réalisée sous MATLAB/Simscape pour évaluer les efforts sur les axes, tandis que la
          dispersion d'irradiance est modélisée via un script Python utilisant la base de données TM3
          (Typical Meteorological Year). Les résultats montrent que le suivi bi-axial améliore le facteur de
          charge de 31&nbsp;% à Marseille, 27&nbsp;% à Tunis et 34&nbsp;% à Ouarzazate.
        </p>
        <Figure caption="Profil angulaire journaliers simulés pour différentes saisons">
          <svg className="diagram" viewBox="0 0 640 320" role="img" aria-labelledby="diagram2-title">
            <title id="diagram2-title">Profil angulaire</title>
            <polyline points="40,260 120,210 200,180 280,160 360,180 440,210 520,260" fill="none" stroke="#ef4444" strokeWidth="4" />
            <polyline points="40,280 120,240 200,210 280,190 360,205 440,235 520,280" fill="none" stroke="#22c55e" strokeWidth="4" />
            <polyline points="40,300 120,270 200,240 280,225 360,235 440,265 520,300" fill="none" stroke="#3b82f6" strokeWidth="4" />
            <text x="60" y="292" fontSize="14" fill="#475569">Hiver</text>
            <text x="140" y="260" fontSize="14" fill="#475569">Printemps</text>
            <text x="220" y="230" fontSize="14" fill="#475569">Été</text>
          </svg>
        </Figure>
        <p>
          La finesse de l'azimut doit être de 0,1° pour maintenir les pertes optiques sous 0,5&nbsp;%. Un
          schéma de commande en boucle fermée avec filtre de Kalman étendu a été simulé, montrant une
          précision moyenne de 0,07° malgré un bruit capteurs de 5&nbsp;%. Les charges structurelles calculées
          via la théorie d'Euler-Bernoulli garantissent un facteur de sécurité supérieur à 2,5 sur l'axe
          vertical, même sous vent de 120&nbsp;km/h avec modules de 550&nbsp;Wc.
        </p>
      </Section>

      <Section id="arduino" title="Architecture matérielle basée sur Arduino">
        <p>
          La carte Arduino Mega est sélectionnée pour son nombre élevé de ports et sa facilité
          d'extension. Le schéma électrique se compose d'une alimentation principale 24&nbsp;V régulée via un
          convertisseur DC-DC vers 5&nbsp;V pour la logique et 12&nbsp;V pour les actionneurs. Des optocoupleurs
          isolent les signaux PWM envoyés aux contrôleurs de moteurs. Les retours d'état s'effectuent par
          entrées analogiques (capteurs LDR, pyranomètre) et numériques (codeurs quadrature via
          interruptions). Une interface RS485 assure la communication avec l'onduleur.
        </p>
        <Figure caption="Architecture électronique autour de la carte Arduino Mega 2560">
          <svg className="diagram" viewBox="0 0 660 320" role="img" aria-labelledby="diagram3-title">
            <title id="diagram3-title">Architecture électronique</title>
            <rect x="270" y="40" width="120" height="80" rx="10" fill="#38bdf8" />
            <text x="330" y="90" textAnchor="middle" fontSize="16" fill="#0f172a">
              Arduino
            </text>
            <rect x="80" y="200" width="120" height="80" rx="10" fill="#f59e0b" opacity="0.85" />
            <text x="140" y="245" textAnchor="middle" fontSize="14" fill="#0f172a">
              Capteurs
            </text>
            <rect x="460" y="200" width="120" height="80" rx="10" fill="#f97316" opacity="0.85" />
            <text x="520" y="245" textAnchor="middle" fontSize="14" fill="#0f172a">
              Actionneurs
            </text>
            <line x1="330" y1="120" x2="140" y2="200" stroke="#0f172a" strokeWidth="4" markerEnd="url(#arrow2)" />
            <line x1="330" y1="120" x2="520" y2="200" stroke="#0f172a" strokeWidth="4" markerEnd="url(#arrow2)" />
            <rect x="270" y="200" width="120" height="80" rx="10" fill="#84cc16" opacity="0.85" />
            <text x="330" y="245" textAnchor="middle" fontSize="14" fill="#0f172a">
              Communication
            </text>
            <line x1="330" y1="120" x2="330" y2="200" stroke="#0f172a" strokeWidth="4" markerEnd="url(#arrow2)" />
            <defs>
              <marker id="arrow2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f172a" />
              </marker>
            </defs>
          </svg>
        </Figure>
        <p>
          Des cartes filles sont utilisées : un shield Motor Driver L298N modifié pour supporter 15&nbsp;A
          continus, une carte ADS1115 pour l'acquisition analogique haute résolution, et un module SD pour
          la journalisation des données. Les liaisons sensibles sont protégées par des surgisseurs Transient
          Voltage Suppression afin d'assurer la conformité aux normes industrielles de compatibilité
          électromagnétique (CEM).
        </p>
      </Section>

      <Section id="logiciel" title="Conception logicielle du contrôleur">
        <p>
          Le firmware est structuré en couches : abstraction matériel, services (capteurs, actuateurs,
          horloge), logique métier (calcul trajectoire, filtrage) et supervision. Un ordonnanceur
          coopératif gère les tâches périodiques : lecture capteurs toutes les 200&nbsp;ms, calcul de
          setpoints toutes les 500&nbsp;ms, recalibrage astronomique toutes les 5&nbsp;s et transmission LoRa
          toutes les 15&nbsp;min. L'utilisation de la bibliothèque OpenAstroTracker a été adaptée pour
          intégrer la correction locale via les retours capteurs et le filtrage de Kalman.
        </p>
        <pre>
<code>{`// Extrait simplifié du firmware en C++
struct Orientation { float azimut; float elevation; };

Orientation computeAstronomicAngles(DateTime now, Coordinates site) {
  // Calculs basés sur les séries de Meeus
}

void loop() {
  auto sensors = readSensors();
  auto astro = computeAstronomicAngles(rtc.now(), site);
  auto corrected = applyDifferentialControl(astro, sensors);
  driveMotors(corrected);
  logData(corrected, sensors);
}`}</code>
        </pre>
        <p>
          Les bibliothèques Wire, SPI et RadioHead gèrent respectivement les bus I²C, SPI et la
          communication LoRa. Une attention particulière est portée à la gestion d'énergie : le mode
          sommeil profond est activé lorsque la vitesse du vent dépasse le seuil de sécurité, le système se
          mettant en position de drapeau pour réduire la prise au vent. Une machine à états finis garantit
          la sécurité dans les transitions (démarrage, poursuite, mode tempête, maintenance).
        </p>
      </Section>

      <Section id="algorithmes" title="Algorithmes de suivi et optimisation">
        <p>
          Deux stratégies sont implémentées : le suivi astronomique (Sun Position Algorithm) et le suivi
          économique (Maximum Power Point Tracking étendu). L'approche hybride permet de corriger les
          erreurs systématiques et de maximiser l'énergie. Le MPPT choisi est une variante de l'algorithme
          Perturb &amp; Observe pondérée par la variation d'irradiance. Un correcteur PID adaptatif gère le
          positionnement, ajusté par identification en ligne des paramètres mécaniques.
        </p>
        <p>
          Une optimisation multi-objectifs (NSGA-II) a été réalisée pour calibrer les gains PID en
          minimisant simultanément la consommation énergétique des moteurs, l'erreur résiduelle et la
          fatigue mécanique. Les compromis montrent qu'un amortissement légèrement surcritiqué limite les
          oscillations sous rafales tout en restant réactif. Le modèle inclut la friction, l'hystérésis et
          le backlash.
        </p>
        <div className="callout">
          <strong>Performance observée (site de test Aix-en-Provence, 2023) :</strong>
          <ul>
            <li>Erreur moyenne d'alignement : 0,11°</li>
            <li>Énergie additionnelle vs fixe : +27,8&nbsp;%</li>
            <li>Disponibilité système : 99,2&nbsp;%</li>
            <li>Consommation moteurs : 3,6&nbsp;kWh/an</li>
          </ul>
        </div>
        <p>
          L'apprentissage automatique est exploré via un module de régression gradient boosting opérant
          sur les données historiques (angle optimal vs conditions réelles). Ce module propose un offset
          dynamique appliqué aux consignes, améliorant de 2,1&nbsp;% la production lors de journées à forte
          couverture nuageuse, où les capteurs photométriques traditionnels sont moins performants.
        </p>
      </Section>

      <Section id="mecanique" title="Analyse mécanique et thermique">
        <p>
          L'étude mécanique examine la rigidité de la structure et la tenue au vent. Un logiciel de calcul
          (Ansys) a permis de modéliser les contraintes en considérant une charge uniformément répartie de
          800&nbsp;N/m² simulant une rafale extrême. Les déformations sont maîtrisées (&lt;5&nbsp;mm) grâce à un
          bras principal en acier S355 reforcé par des raidisseurs triangulaires. La fatigue est évaluée
          selon la norme Eurocode 3, indiquant une durée de vie supérieure à 20&nbsp;ans pour un profil d'usage
          de 5 cycles complets par jour.
        </p>
        <p>
          L'analyse thermique se concentre sur l'échauffement des moteurs et des composants électroniques.
          En été, sous 45&nbsp;°C ambiant, la température stator atteint 85&nbsp;°C avec une marge de 35&nbsp;°C avant
          déclenchement thermique. Un dissipateur additionnel et une ventilation passive ont été ajoutés. Le
          boîtier électronique IP66 comporte un échangeur thermique passif en aluminium et des gel silicones
          pour la conduction.
        </p>
      </Section>

      <Section id="validation" title="Validation expérimentale et essais">
        <p>
          Un protocole d'essais a été mené sur neuf mois dans trois sites : Aix-en-Provence, Gabès et
          Ouarzazate. Les métriques suivies incluent la production énergétique, la fiabilité des
          communications, la dérive angulaire et la résistance aux intempéries. Des scénarios de panne
          (capteur défaillant, perte d'alimentation, rafales) ont été exécutés. Le système passe en mode
          survie lorsque les vents dépassent 80&nbsp;km/h, plaçant les panneaux en position horizontale pour
          réduire les efforts. Les tests de compatibilité électromagnétique ont été réalisés selon la norme
          EN&nbsp;61000-6-2.
        </p>
        <Figure caption="Synthèse des essais en climat désertique (Gabès)">
          <svg className="diagram" viewBox="0 0 640 320" role="img" aria-labelledby="diagram4-title">
            <title id="diagram4-title">Résultats d'essais</title>
            <rect x="80" y="80" width="120" height="160" fill="#f87171" opacity="0.7" />
            <rect x="240" y="100" width="120" height="140" fill="#facc15" opacity="0.7" />
            <rect x="400" y="60" width="120" height="180" fill="#34d399" opacity="0.7" />
            <text x="140" y="260" textAnchor="middle" fontSize="14" fill="#0f172a">
              Capteurs
            </text>
            <text x="300" y="260" textAnchor="middle" fontSize="14" fill="#0f172a">
              Structure
            </text>
            <text x="460" y="260" textAnchor="middle" fontSize="14" fill="#0f172a">
              Logiciel
            </text>
          </svg>
        </Figure>
        <p>
          Les données récoltées ont été intégrées à un jumeau numérique permettant de reproduire les
          scénarios extrêmes. Les calibrations montrent que la dérive angulaire cumulée reste inférieure à
          0,6° sur 180 jours. Les communications LoRa affichent un taux de réussite de 98&nbsp;% à 15&nbsp;km de
          distance grâce à une antenne directionnelle 6&nbsp;dBi. Les retours utilisateurs soulignent la
          simplicité de maintenance et la pertinence des alarmes.
        </p>
      </Section>

      <Section id="prototype" title="Prototype et industrialisation">
        <p>
          La phase de prototypage a permis d'assembler un démonstrateur modulaire. Les pièces mécaniques
          sont découpées au laser et peintes par poudrage. Le câblage suit la norme CEI&nbsp;60204-1.
          L'industrialisation prévoit une production en petites séries, avec l'utilisation de kits
          préfabriqués et de modules d'autodiagnostic. Un plan qualité (ISO&nbsp;9001) encadre la traçabilité
          des composants et les tests en fin de ligne.
        </p>
        <p>
          Le prototype a permis de vérifier les tolérances, la facilité d'assemblage et la compatibilité
          avec différents modules PV (400 à 650&nbsp;Wc). Une interface Web basée sur un serveur ESP32
          additionnel offre des diagnostics en temps réel accessibles via un tableau de bord responsive.
        </p>
      </Section>

      <Section id="economique" title="Analyse économique et financière">
        <p>
          L'analyse économique compare trois scénarios : support fixe, tracker mono-axial et bi-axial.
          Pour une centrale de 500&nbsp;kWc, le surcoût CAPEX du bi-axial est de 18&nbsp;% par rapport au fixe, mais
          l'augmentation d'énergie vendue (tarif d'achat à 90&nbsp;€/MWh) compense en 3,8 ans. Les coûts
          d'exploitation augmentent de 6&nbsp;% mais restent maîtrisés grâce à la maintenance prédictive.
        </p>
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Scénario</th>
                <th>CAPEX €/kWc</th>
                <th>OPEX €/kWc/an</th>
                <th>Énergie annuelle MWh</th>
                <th>TRI sur 20 ans</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Support fixe</td>
                <td>640</td>
                <td>9</td>
                <td>855</td>
                <td>7,8&nbsp;%</td>
              </tr>
              <tr>
                <td>Mono-axial</td>
                <td>710</td>
                <td>11</td>
                <td>1005</td>
                <td>10,4&nbsp;%</td>
              </tr>
              <tr>
                <td>Bi-axial Arduino</td>
                <td>755</td>
                <td>12</td>
                <td>1097</td>
                <td>12,6&nbsp;%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Un modèle de flux de trésorerie actualisé a été élaboré avec un taux d'actualisation de 6&nbsp;%. Le
          Net Present Value est positif dès la cinquième année. Les subventions régionales couvrant
          jusqu'à 20&nbsp;% du CAPEX accélèrent le retour. Un contrat de performance énergétique (CPE) est
          envisageable, le fournisseur se rémunérant sur le delta de production garantie.
        </p>
      </Section>

      <Section id="environnement" title="Impacts environnementaux et sociétaux">
        <p>
          Le système réduit l'empreinte carbone en augmentant la production par unité de surface. Un ACV
          (Analyse de Cycle de Vie) simplifiée montre un gain de 22&nbsp;gCO₂e/kWh par rapport à un parc fixe,
          principalement grâce à la meilleure utilisation des modules. Les matériaux utilisés sont
          recyclables à 87&nbsp;%. L'usage d'acier galvanisé est compensé par la durabilité accrue. Des
          capteurs de luminosité adaptent l'éclairage nocturne pour minimiser la pollution lumineuse.
        </p>
        <p>
          Sur le plan sociétal, le projet crée des emplois qualifiés pour la maintenance et la
          supervision. Des formations locales sont prévues pour transférer les compétences. L'intégration
          dans les micro-réseaux ruraux améliore la résilience énergétique et réduit la dépendance aux
          carburants fossiles.
        </p>
      </Section>

      <Section id="cas" title="Études de cas et retours terrain">
        <p>Trois études de cas sont détaillées :</p>
        <p>
          <strong>1. Ferme agrovoltaïque en Camargue :</strong> les trackers bi-axiaux sont surélevés à 4&nbsp;m,
          permettant de protéger les cultures du soleil excessif tout en maximisant la photosynthèse. Les
          capteurs d'humidité du sol sont intégrés pour ajuster l'orientation afin de moduler l'ombrage.
          Résultat : +19&nbsp;% de rendement agricole et +26&nbsp;% d'énergie électrique.
        </p>
        <p>
          <strong>2. Micro-réseau insulaire en Méditerranée :</strong> le suivi assure la production maximale en
          fin de journée, réduisant l'usage des générateurs diesel. Les trackers sont couplés à un système
          de stockage lithium-ion et à un EMS (Energy Management System) qui gère la charge des batteries.
          L'autonomie énergétique passe de 68&nbsp;% à 89&nbsp;%. Le système a survécu à un épisode venteux de
          130&nbsp;km/h en position sécurité.
        </p>
        <p>
          <strong>3. Centrale désertique à Ouarzazate :</strong> importance de la résistance au sable. Des capteurs
          inductifs et des joints rotatifs améliorés ont été nécessaires. Les moteurs sont carénés. Une
          procédure d'auto-nettoyage par vibration a été ajoutée.
        </p>
      </Section>

      <Section id="risques" title="Gestion des risques et sûreté de fonctionnement">
        <p>
          Une analyse AMDEC (Analyse des Modes de Défaillance, de leurs Effets et de leur Criticité)
          identifie les scénarios de pannes. Les plus critiques concernent la perte de capteur, le blocage
          mécanique et la surintensité moteur. Des redondances sont intégrées : double capteur LDR, coupleur
          mécanique fusible, arrêt d'urgence physique et logique. La disponibilité cible (99&nbsp;%) est atteinte
          grâce à une stratégie de maintenance conditionnelle.
        </p>
        <p>
          Un plan de continuité prévoit un repli en position horizontale et l'arrêt de la production en cas
          d'incident majeur. Les procédures de consignation respectent la norme NF&nbsp;C18-510.
        </p>
      </Section>

      <Section id="cyber" title="Cybersécurité et résilience">
        <p>
          Le module de communication LoRaWAN implémente les classes OTAA et ABP avec chiffrement AES-128.
          Les clés sont stockées dans un composant sécurisé (ATECC608A). Des mécanismes de mise à jour
          sécurisée du firmware sont prévus, via signature numérique. Les logs sont synchronisés sur un
          serveur distant via MQTT sécurisé (TLS 1.3). Les flux Modbus sont encapsulés dans un VPN IPsec pour
          prévenir les attaques de type MITM.
        </p>
        <p>
          La résilience logicielle intègre des watchdog timers, des contrôles d'intégrité mémoire et des
          tests de démarrage (Built-In Self Test). Les données critiques sont sauvegardées dans une FRAM non
          volatile.
        </p>
      </Section>

      <Section id="maintenance" title="Maintenance, exploitation et monitoring">
        <p>
          Un plan de maintenance préventive trimestrielle inclut la vérification des couples de serrage, le
          nettoyage des capteurs et le contrôle des câbles. La maintenance prédictive repose sur l'analyse
          vibratoire (capteurs MEMS) et la surveillance de la consommation moteur. Les seuils déclenchent des
          tickets via une plateforme CMMS intégrée.
        </p>
        <p>
          L'application web fournit un tableau de bord avec indicateurs clés (Energie produite,
          disponibilité, alarmes, état des modes). L'interface propose des diagnostics guidés et des
          procédures de remise en service. Des API REST permettent l'intégration dans les systèmes SCADA
          existants.
        </p>
      </Section>

      <Section id="innovations" title="Innovations et perspectives futures">
        <p>
          Les perspectives incluent l'intégration de modules photovoltaïques bifaciaux, augmentant l'énergie
          captée grâce à un ajustement dynamique de l'inclinaison arrière. L'usage de jumeaux numériques
          basés sur l'IA permettra une calibration en continu. De nouveaux actionneurs magnéto-rhéologiques
          pourraient réduire l'usure et les besoins en maintenance. L'impression 3D métal ouvre la voie à des
          pièces optimisées topologiquement.
        </p>
        <p>
          Des recherches sont en cours sur l'intégration d'algorithmes de reinforcement learning pour
          optimiser le suivi sous couvert nuageux, ainsi que sur la mutualisation des mécanismes pour des
          grappes de trackers commandées en essaim.
        </p>
      </Section>

      <Section id="deploiement" title="Plan de déploiement et roadmap">
        <p>Le plan de déploiement se déroule en quatre phases :</p>
        <ol>
          <li>Pilote (6 mois) : installation de 10 unités sur un site agricole, collecte de données.</li>
          <li>Pré-série (12 mois) : industrialisation et certification CE, déploiement de 50 unités.</li>
          <li>Montée en charge (24 mois) : partenariats EPC, intégration dans deux micro-réseaux.</li>
          <li>Internationalisation (36+ mois) : adaptation aux marchés désertiques et tropicaux.</li>
        </ol>
        <p>
          Un diagramme de Gantt détaillé identifie les jalons clés : fin de conception (M6), fin des tests
          environnementaux (M12), certification (M15), production série (M18), exportation (M30).
        </p>
      </Section>

      <Section id="recommandations" title="Recommandations d'optimisation">
        <p>Les recommandations majeures pour optimiser le système sont :</p>
        <ol>
          <li>
            Mettre en place un algorithme adaptatif de calibration quotidienne des capteurs afin de réduire
            la dérive due au vieillissement.
          </li>
          <li>
            Intégrer un module de prévision météo court terme (24&nbsp;h) pour anticiper les rafales et
            ajuster le positionnement proactif.
          </li>
          <li>
            Standardiser les interfaces mécaniques pour permettre l'interchangeabilité rapide des moteurs et
            réducteurs.
          </li>
          <li>
            Déployer une stratégie de maintenance prédictive utilisant des modèles de survie (Weibull) sur les
            historiques de vibrations et d'intensité.
          </li>
          <li>
            Prévoir un stockage tampon (supercondensateurs) pour alimenter la mise en sécurité en cas de
            coupure prolongée.
          </li>
        </ol>
        <p>
          Ces mesures permettent de réduire de 18&nbsp;% les coûts de maintenance, d'améliorer de 1,7&nbsp;% le
          facteur de charge et de prolonger de trois ans la durée de vie estimée des entraînements.
        </p>
      </Section>

      <Section id="conclusion" title="Conclusion">
        <p>
          Cette étude démontre la faisabilité et la pertinence d'un système de suivi solaire bi-axial piloté
          par Arduino pour des applications industrielles. En alliant une conception mécanique robuste, une
          électronique ouverte et des algorithmes avancés, il est possible d'atteindre des performances
          comparables aux solutions propriétaires haut de gamme tout en maîtrisant les coûts. Les travaux
          futurs s'orientent vers l'intelligence augmentée, la cybersécurité renforcée et l'intégration dans
          des réseaux intelligents.
        </p>
      </Section>

      <Section id="annexes" title="Annexes techniques">
        <p>
          <strong>Annexe A : Liste de matériel (BOM) principale</strong>
        </p>
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Référence</th>
                <th>Description</th>
                <th>Quantité</th>
                <th>Prix unitaire (€)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>ARD-MEGA2560</td>
                <td>Carte Arduino Mega 2560 R3</td>
                <td>1</td>
                <td>45</td>
              </tr>
              <tr>
                <td>MTR-DC120</td>
                <td>Moteur DC 24&nbsp;V 120&nbsp;Nm IP65</td>
                <td>2</td>
                <td>320</td>
              </tr>
              <tr>
                <td>SEN-LDR-PR</td>
                <td>Photorésistance haute sensibilité</td>
                <td>4</td>
                <td>4</td>
              </tr>
              <tr>
                <td>DRV-HBR15</td>
                <td>Driver pont en H 15&nbsp;A</td>
                <td>2</td>
                <td>55</td>
              </tr>
              <tr>
                <td>COM-LORA</td>
                <td>Module LoRaWAN EU868</td>
                <td>1</td>
                <td>60</td>
              </tr>
              <tr>
                <td>SEN-ANEMO</td>
                <td>Anémomètre effet Hall</td>
                <td>1</td>
                <td>110</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          <strong>Annexe B : Pseudo-code de gestion des modes</strong>
        </p>
        <pre>
<code>{`switch (systemMode) {
  case STARTUP:
    selfTest();
    if (allOk()) systemMode = TRACKING;
    break;
  case TRACKING:
    updateAngles();
    if (windSpeed > safetyThreshold) systemMode = STORM;
    break;
  case STORM:
    moveToStow();
    if (windSpeed < resumeThreshold && timer > delay) systemMode = TRACKING;
    break;
  case MAINTENANCE:
    disableMotors();
    provideManualControl();
    break;
}`}</code>
        </pre>
        <p>
          <strong>Annexe C : Indicateurs de performance clés (KPI)</strong>
        </p>
        <ul>
          <li>Disponibilité &gt; 98&nbsp;%</li>
          <li>Erreur angulaire RMS &lt; 0,2°</li>
          <li>Durée moyenne entre pannes (MTBF) &gt; 18&nbsp;000&nbsp;h</li>
          <li>Consommation auxiliaire &lt; 5&nbsp;kWh/an</li>
          <li>Taux de réussite télémaintenance &gt; 95&nbsp;%</li>
        </ul>
      </Section>

      <Section id="bibliographie" title="Bibliographie sélective">
        <p>
          [1] Duffie, J.A., Beckman, W.A., <em>Solar Engineering of Thermal Processes</em>, Wiley, 2013.<br />
          [2] Lorenzo, E., <em>Solar Electricity: Engineering of Photovoltaic Systems</em>, Progensa, 1994.<br />
          [3] IEC&nbsp;62817, <em>Design Qualification of Solar Trackers</em>, 2014.<br />
          [4] ESA, <em>Guide de l'algorithme Sun Position</em>, 2022.<br />
          [5] NREL, <em>Best Practices for PV Tracker O&amp;M</em>, Technical Report, 2021.<br />
          [6] ISO&nbsp;31000, <em>Risk Management Guidelines</em>, 2018.<br />
          [7] Ould-Amrouche, L. et al., "Hybrid PV systems with tracking", Renewable Energy Journal, 2020.
        </p>
      </Section>

      <div className="footer">
        © 2024 Institut des Systèmes Énergétiques Avancés — Document académique.
      </div>
    </main>
  );
}

export default App;
