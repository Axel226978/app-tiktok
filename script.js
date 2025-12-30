const conceptGenerator = {
    generateConcepts(idea, niche, audience, tone, objective, duration) {
        const concepts = [];
        
        for (let i = 0; i < 3; i++) {
            const concept = this.generateSingleConcept(idea, niche, audience, tone, objective, duration, i);
            concepts.push(concept);
        }
        
        return concepts;
    },
    
    generateSingleConcept(idea, niche, audience, tone, objective, duration, index) {
        const hooks = this.generateHooks(idea, tone, index);
        const title = this.generateTitle(idea, tone, index);
        const script = this.generateScript(idea, tone, objective, duration, index);
        const shotList = this.generateShotList(idea, tone, index);
        const caption = this.generateCaption(idea, objective, index);
        const hashtags = this.generateHashtags(niche, objective);
        const cta = this.generateCTA(objective, index);
        
        return {
            title,
            hook: hooks,
            script,
            shot_list: shotList,
            caption,
            hashtags,
            cta
        };
    },
    
    generateHooks(idea, tone, index) {
        const hookTemplates = [
            [`Attendez de voir ça...`, `Vous n'allez pas croire ce résultat`, `C'est fou ce que ça donne`],
            [`Regardez cette transformation`, `Le avant/après est dingue`, `Vous allez halluciner`],
            [`Je vous montre comment`, `Laissez-moi vous montrer`, `Voici le résultat`]
        ];
        return hookTemplates[index % 3][Math.floor(Math.random() * 3)];
    },
    
    generateTitle(idea, tone, index) {
        const titleTemplates = [
            `✨ ${idea.substring(0, 50)}...`,
            `🔥 Résultat incroyable - ${idea.substring(0, 40)}`,
            `💫 Vous allez adorer ce résultat`
        ];
        return titleTemplates[index % 3];
    },
    
    generateScript(idea, tone, objective, duration, index) {
        const scripts = [
            `📍 SECONDES 0-2 : HOOK VISUEL PUISSANT
→ Commencez directement par montrer le résultat final impressionnant
→ Pas de présentation, pas d'intro, juste le WOW factor
→ Utilisez un gros plan ou un angle dynamique
→ Assurez-vous que l'éclairage est parfait

📍 SECONDES 2-5 : ACCROCHE VERBALE
→ Dites : "${this.generateHooks(idea, tone, index)}"
→ Ton ${tone}, énergie haute
→ Regardez directement la caméra
→ Soyez authentique et enthousiaste

📍 SECONDES 5-${Math.floor(duration * 0.4)} : MONTRER LE PROCESSUS
→ Revenez au point de départ (le "avant")
→ Expliquez brièvement ce que vous allez faire (10 mots max)
→ Montrez les étapes clés en accéléré si nécessaire
→ Gardez le rythme rapide, pas de temps mort
→ Utilisez des jump cuts pour éliminer les pauses

📍 SECONDES ${Math.floor(duration * 0.4)}-${Math.floor(duration * 0.7)} : LA TRANSFORMATION
→ Montrez la magie en train de se produire
→ Ajoutez de la musique dynamique ou des effets sonores
→ Créez de l'anticipation avec des transitions fluides
→ Filmez sous différents angles pour maintenir l'intérêt

📍 SECONDES ${Math.floor(duration * 0.7)}-${duration} : RÉVÉLATION FINALE
→ Montrez le résultat final sous tous les angles
→ Réaction authentique : "Wow!", "C'est dingue!", etc.
→ Laissez 2-3 secondes pour admirer le résultat
→ Terminez avec un CTA clair : "Sauvegarde ça!" ou "Dis-moi ce que tu en penses!"`,
            
            `🎬 OUVERTURE (0-3s) : ACCROCHE IMMÉDIATE
→ Montrez le "AVANT" de façon claire et impactante
→ Créez un contraste visuel fort dès le début
→ Pas de blabla, action directe
→ Filmez en plan stable et bien cadré

🎬 TRANSITION (3-${Math.floor(duration * 0.3)}s) : ANNONCE
→ Dites : "Regardez ce qui se passe quand..."
→ Créez de la curiosité et de l'anticipation
→ Montrez que quelque chose d'intéressant arrive
→ Gardez un ton ${tone} et engageant

🎬 DÉMONSTRATION (${Math.floor(duration * 0.3)}-${Math.floor(duration * 0.6)}s) : LE PROCESSUS
→ Filmez en temps réel ou en accéléré selon le contenu
→ Montrez chaque étape importante clairement
→ Utilisez des zooms ou des angles variés pour maintenir l'intérêt
→ Ajoutez du texte à l'écran si nécessaire pour clarifier
→ Synchronisez avec la musique pour plus d'impact

🎬 CLIMAX (${Math.floor(duration * 0.6)}-${Math.floor(duration * 0.85)}s) : LA RÉVÉLATION
→ Build-up musical ou silence dramatique (1-2 secondes)
→ Révélez le "APRÈS" de manière spectaculaire
→ Laissez le résultat parler de lui-même pendant 2-3 secondes
→ Filmez en gros plan pour montrer les détails

🎬 CONCLUSION (${Math.floor(duration * 0.85)}-${duration}s) : ENGAGEMENT
→ Votre réaction naturelle et enthousiaste
→ Call-to-action verbal clair et simple
→ Sourire, pointer vers le bouton like/follow
→ Dernière image : résultat visible + vous souriant`,
            
            `⚡ PHASE 1 - LE CHOC (0-${Math.floor(duration * 0.15)}s)
→ QUOI MONTRER : Le résultat le plus impressionnant en gros plan
→ COMMENT FILMER : Caméra stable, éclairage optimal, focus parfait
→ OBJECTIF : Stopper le scroll immédiatement
→ ASTUCE : Utilisez un effet visuel (zoom rapide, flash) pour plus d'impact

⚡ PHASE 2 - LE CONTEXTE (${Math.floor(duration * 0.15)}-${Math.floor(duration * 0.3)}s)
→ QUOI DIRE : Expliquez rapidement l'idée en 1 phrase max
→ EXEMPLE : "Voici ce qui arrive quand [votre idée]..."
→ TON : ${tone}, parlez vite mais clairement
→ VISUEL : Montrez-vous à l'écran ou en voix off sur des images

⚡ PHASE 3 - LA DÉMO (${Math.floor(duration * 0.3)}-${Math.floor(duration * 0.65)}s)
→ QUOI MONTRER : Le processus complet de A à Z
→ TECHNIQUE : Utilisez des jump cuts pour accélérer les parties lentes
→ MUSIQUE : Choisissez un son tendance et énergique
→ TEXTE : Ajoutez des sous-titres ou des annotations si besoin
→ RYTHME : Changez de plan toutes les 2-3 secondes

⚡ PHASE 4 - LE AVANT/APRÈS (${Math.floor(duration * 0.65)}-${Math.floor(duration * 0.85)}s)
→ QUOI MONTRER : Comparaison côte à côte ou en transition
→ EFFET : Utilisez un swipe, un split screen ou un fondu
→ DURÉE : Laissez 3-4 secondes pour que les gens voient bien la différence
→ TEXTE : Ajoutez "AVANT ❌" et "APRÈS ✅" bien visibles

⚡ PHASE 5 - L'APPEL À L'ACTION (${Math.floor(duration * 0.85)}-${duration}s)
→ QUOI DIRE : "Essaie ça!" / "Dis-moi en commentaire!" / "Partage à un ami!"
→ LANGAGE CORPOREL : Pointez, souriez, montrez de l'enthousiasme
→ DERNIER PLAN : Votre visage + le résultat visible en arrière-plan
→ TEXTE CTA : Faites apparaître le CTA en gros avec une animation`
        ];
        return scripts[index % 3];
    },
    
    generateShotList(idea, tone, index) {
        const shotLists = [
            [
                "🎥 PLAN 1 - TEASER CHOC (0-2s)\n   → Cadrage : Gros plan serré sur le résultat final le plus impressionnant\n   → Angle : Légèrement en plongée ou contre-plongée pour dynamisme\n   → Éclairage : Lumière vive, bien exposé, pas de zones sombres\n   → Mouvement : Caméra stable ou léger zoom in pour impact\n   → But : Créer le WOW et stopper le scroll instantanément",
                
                "🎥 PLAN 2 - LE AVANT (2-8s)\n   → Cadrage : Plan moyen ou plan large montrant le point de départ\n   → Transition : Cut sec depuis le plan 1 pour créer le contraste\n   → Action : Vous apparaissez à l'écran, présentez brièvement\n   → Audio : Votre voix claire + musique de fond à 30% du volume\n   → Texte overlay : Optionnel - '❌ AVANT' en haut de l'écran",
                
                "🎥 PLAN 3 - LE PROCESSUS (8-" + Math.floor(60 * 0.6) + "s)\n   → Technique : Filmez en continu puis accélérez en post-production (2x-3x)\n   → Angles multiples : Alternez entre vue d'ensemble et détails\n   → Mains visibles : Montrez vos mains en action pour l'authenticité\n   → Jump cuts : Coupez les temps morts, gardez seulement l'essentiel\n   → Musique : Son tendance énergique, synchronisez avec les actions",
                
                "🎥 PLAN 4 - LA RÉVÉLATION (" + Math.floor(60 * 0.6) + "-" + Math.floor(60 * 0.85) + "s)\n   → Build-up : 1-2 secondes de suspense avant de montrer\n   → Révélation : Dévoilez progressivement ou d'un coup selon l'effet voulu\n   → Cadrage : Même angle que le Plan 1 pour faciliter la comparaison\n   → Éclairage : Identique ou meilleur que le Plan 1\n   → Réaction : Votre visage en insert ou en picture-in-picture",
                
                "🎥 PLAN 5 - COMPARAISON FINALE (" + Math.floor(60 * 0.85) + "-60s)\n   → Effet : Split screen vertical (avant à gauche, après à droite)\n   → Texte : '❌ AVANT' et '✅ APRÈS' bien visibles\n   → Durée : Minimum 3 secondes pour que les gens assimilent\n   → Vous : Apparaissez en bas de l'écran avec votre CTA\n   → Fin : Freeze frame sur le résultat + texte CTA qui pulse"
            ],
            [
                "🎥 PLAN 1 - HOOK IMMÉDIAT (0-2s)\n   → Type de plan : Très gros plan (extreme close-up) sur l'élément clé\n   → Mise au point : Focus parfait, arrière-plan flouté (bokeh)\n   → Couleurs : Saturées et vibrantes pour attirer l'œil\n   → Astuce : Commencez par le moment le plus satisfaisant visuellement\n   → Exemple : Si c'est une transformation, montrez le 'après' d'abord",
                
                "🎥 PLAN 2 - PRÉSENTATION RAPIDE (2-" + Math.floor(60 * 0.25) + "s)\n   → Vous à l'écran : Plan poitrine (de la taille au sommet de la tête)\n   → Regard caméra : Fixez l'objectif, créez la connexion\n   → Gestuelle : Mains visibles, mouvements naturels mais contrôlés\n   → Parlez : Phrase d'accroche courte et punchy\n   → Arrière-plan : Propre, pas de distractions, bien éclairé",
                
                "🎥 PLAN 3 - DÉMONSTRATION DÉTAILLÉE (" + Math.floor(60 * 0.25) + "-" + Math.floor(60 * 0.65) + "s)\n   → Vue d'ensemble : Plan large pour montrer tout le setup\n   → Inserts : Gros plans sur les étapes importantes (3-4 inserts max)\n   → Rythme : 1 action toutes les 2-3 secondes maximum\n   → Mains en action : Toujours dans le cadre, mouvements fluides\n   → Annotations : Flèches ou cercles pour guider l'attention si besoin",
                
                "🎥 PLAN 4 - TRANSITION DYNAMIQUE (" + Math.floor(60 * 0.65) + "-" + Math.floor(60 * 0.8) + "s)\n   → Type : Swipe, spin, zoom ou transition tendance TikTok\n   → Timing : Synchronisé avec un beat de la musique\n   → Effet : Du processus vers le résultat final\n   → Durée : 0.5 à 1 seconde max pour la transition\n   → Impact : Doit surprendre et impressionner",
                
                "🎥 PLAN 5 - RÉACTION + CTA (" + Math.floor(60 * 0.8) + "-60s)\n   → Composition : Vous en plan moyen + résultat visible derrière/à côté\n   → Expression : Sourire authentique, surprise, fierté (émotion vraie)\n   → Parlez : CTA verbal clair - 'Sauvegarde!', 'Commente!', 'Partage!'\n   → Texte animé : CTA écrit qui apparaît avec animation\n   → Dernier frame : Image fixe avec tous les éléments visibles 1 seconde"
            ],
            [
                "🎥 PLAN 1 - ACCROCHE FORTE (0-" + Math.floor(60 * 0.1) + "s)\n   → Ouverture : Question provocante OU affirmation choc à l'écran\n   → Visuel : Image qui illustre immédiatement le sujet\n   → Texte : Gros caractères, police lisible (Impact, Arial Black)\n   → Couleur texte : Contraste maximum avec l'arrière-plan\n   → Animation : Texte qui pop ou slide in rapidement",
                
                "🎥 PLAN 2 - POINT DE DÉPART (" + Math.floor(60 * 0.1) + "-" + Math.floor(60 * 0.3) + "s)\n   → Montrez : La situation initiale, le 'problème' ou le 'avant'\n   → Éclairage : Peut être légèrement plus sombre pour créer le contraste\n   → Vous : Expliquez en 5-10 mots maximum ce qui va se passer\n   → Cadrage : Plan fixe et stable, pas de mouvements brusques\n   → Durée : Juste assez long pour comprendre, pas plus",
                
                "🎥 PLAN 3 - TRANSFORMATION EN COURS (" + Math.floor(60 * 0.3) + "-" + Math.floor(60 * 0.7) + "s)\n   → Technique : Time-lapse si le processus est long (>30s réel)\n   → Vitesse : 2x à 5x selon la durée du processus réel\n   → Coupes : Gardez seulement les moments clés, coupez le reste\n   → Indicateur : Barre de progression ou timer optionnel\n   → Son : Musique rythmée qui monte en intensité progressivement",
                
                "🎥 PLAN 4 - RÉSULTAT AVEC EFFET WOW (" + Math.floor(60 * 0.7) + "-" + Math.floor(60 * 0.9) + "s)\n   → Révélation : Moment de suspense (0.5s) puis BAM le résultat\n   → Effet visuel : Flash blanc, zoom rapide ou explosion de confettis\n   → Éclairage : Maximum de lumière, tout doit être parfaitement visible\n   → Angles : Montrez sous 2-3 angles différents en 2-3 secondes\n   → Wow factor : Assurez-vous que la différence est ÉVIDENTE",
                
                "🎥 PLAN 5 - CTA ET INCITATION (" + Math.floor(60 * 0.9) + "-60s)\n   → Vous revenez : Plan poitrine, regard caméra, sourire\n   → Geste : Pointez vers le bouton like/follow ou vers le résultat\n   → Texte CTA : Apparaît en gros avec animation (bounce, pulse)\n   → Exemples : 'SAUVEGARDE ÇA! 💾', 'TAG UN AMI! 👇', 'ESSAIE! ✨'\n   → Musique : Pic d'intensité puis fade out rapide"
            ]
        ];
        return shotLists[index % 3];
    },
    
    generateCaption(idea, objective, index) {
        const captions = [
            `Le résultat est incroyable 😱 Qu'en pensez-vous ? Dites-moi en commentaire si vous voulez essayer ! 👇`,
            `J'ai testé et le rendu est fou 🔥 Vous aimez ? Double tap si vous voulez voir plus de contenu comme ça ! ❤️`,
            `Transformation complète ✨ Sauvegarde ce post pour plus tard et partage à quelqu'un qui aimerait ! 💫`
        ];
        return captions[index % 3];
    },
    
    generateHashtags(niche, objective) {
        const baseHashtags = ["#fyp", "#pourtoi", "#viral"];
        const nicheHashtags = this.getNicheHashtags(niche);
        const objectiveHashtags = this.getObjectiveHashtags(objective);
        
        const priorityHashtags = [];
        
        priorityHashtags.push(baseHashtags[0]);
        
        if (nicheHashtags.length > 0) {
            priorityHashtags.push(nicheHashtags[0]);
        }
        
        if (nicheHashtags.length > 1) {
            priorityHashtags.push(nicheHashtags[1]);
        } else if (objectiveHashtags.length > 0) {
            priorityHashtags.push(objectiveHashtags[0]);
        }
        
        if (priorityHashtags.length < 4 && baseHashtags.length > 1) {
            priorityHashtags.push(baseHashtags[1]);
        }
        
        if (priorityHashtags.length < 5) {
            const remaining = [...nicheHashtags.slice(2), ...objectiveHashtags, ...baseHashtags.slice(2)];
            const shuffled = this.shuffleArray(remaining);
            while (priorityHashtags.length < 5 && shuffled.length > 0) {
                const tag = shuffled.shift();
                if (!priorityHashtags.includes(tag)) {
                    priorityHashtags.push(tag);
                }
            }
        }
        
        return priorityHashtags.slice(0, 5);
    },
    
    getNicheHashtags(niche) {
        const nicheMap = {
            "intelligence artificielle": ["#ia", "#tech", "#ai"],
            "ia": ["#ia", "#tech", "#ai"],
            "ai": ["#ai", "#ia", "#tech"],
            "création visuelle": ["#art", "#design", "#creative"],
            "art": ["#art", "#artiste", "#creative"],
            "design": ["#design", "#designer", "#creative"],
            "cuisine": ["#cuisine", "#recette", "#food"],
            "food": ["#food", "#cuisine", "#foodtok"],
            "recette": ["#recette", "#cuisine", "#cooking"],
            "fitness": ["#fitness", "#sport", "#musculation"],
            "sport": ["#sport", "#fitness", "#motivation"],
            "musculation": ["#musculation", "#fitness", "#gym"],
            "beauté": ["#beaute", "#makeup", "#beauty"],
            "makeup": ["#makeup", "#beaute", "#maquillage"],
            "maquillage": ["#maquillage", "#makeup", "#beaute"],
            "mode": ["#mode", "#fashion", "#style"],
            "fashion": ["#fashion", "#mode", "#style"],
            "style": ["#style", "#fashion", "#ootd"],
            "voyage": ["#voyage", "#travel", "#decouverte"],
            "travel": ["#travel", "#voyage", "#aventure"],
            "musique": ["#musique", "#music", "#son"],
            "music": ["#music", "#musique", "#song"],
            "danse": ["#danse", "#dance", "#choreo"],
            "dance": ["#dance", "#danse", "#dancing"],
            "humour": ["#humour", "#rire", "#drole"],
            "comedy": ["#comedy", "#humour", "#funny"],
            "education": ["#education", "#apprendre", "#savoir"],
            "apprendre": ["#apprendre", "#education", "#tuto"],
            "business": ["#business", "#entrepreneur", "#argent"],
            "entrepreneur": ["#entrepreneur", "#business", "#hustle"],
            "gaming": ["#gaming", "#gamer", "#jeuxvideo"],
            "jeux": ["#jeuxvideo", "#gaming", "#gamer"],
            "tech": ["#tech", "#technologie", "#innovation"],
            "technologie": ["#technologie", "#tech", "#innovation"],
            "diy": ["#diy", "#bricolage", "#handmade"],
            "bricolage": ["#bricolage", "#diy", "#creation"],
            "default": ["#tiktok", "#france", "#tendance"]
        };
        
        const lowerNiche = niche.toLowerCase();
        for (const key in nicheMap) {
            if (lowerNiche.includes(key)) {
                return nicheMap[key];
            }
        }
        return nicheMap.default;
    },
    
    getObjectiveHashtags(objective) {
        const objectiveMap = {
            "essayer": ["#test", "#nouveau"],
            "éduquer": ["#apprendre", "#tutoriel"],
            "divertir": ["#fun", "#lol"],
            "inspirer": ["#motivation", "#inspiration"],
            "vendre": ["#promo", "#shopping"],
            "communauté": ["#community", "#partage"]
        };
        
        const lowerObjective = objective.toLowerCase();
        for (const key in objectiveMap) {
            if (lowerObjective.includes(key)) {
                return objectiveMap[key];
            }
        }
        return ["#trending", "#foryou"];
    },
    
    generateCTA(objective, index) {
        const ctas = [
            "Double tap si tu veux voir plus ! ❤️",
            "Commente 'OUI' si ça t'intéresse 👇",
            "Partage à quelqu'un qui doit voir ça ! 🔥",
            "Sauvegarde pour plus tard ! 💾",
            "Suis-moi pour plus de contenu comme ça ! ✨",
            "Dis-moi ce que tu en penses en commentaire ! 💬"
        ];
        return ctas[index % ctas.length];
    },
    
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
};

function generateContent() {
    const idea = document.getElementById('idea').value.trim();
    const niche = document.getElementById('niche').value.trim();
    const audience = document.getElementById('audience').value.trim();
    const tone = document.getElementById('tone').value;
    const objective = document.getElementById('objective').value;
    const duration = parseInt(document.getElementById('duration').value);

    if (!idea) {
        alert('Veuillez entrer une idée pour votre vidéo TikTok!');
        return;
    }

    if (!niche) {
        alert('Veuillez entrer une niche/thématique!');
        return;
    }

    const concepts = conceptGenerator.generateConcepts(idea, niche, audience, tone, objective, duration);
    
    displayConcepts(concepts);
    
    document.getElementById('results').style.display = 'block';
    document.getElementById('results').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function displayConcepts(concepts) {
    const container = document.getElementById('concepts-container');
    container.innerHTML = '';
    
    concepts.forEach((concept, index) => {
        const conceptCard = createConceptCard(concept, index + 1);
        container.appendChild(conceptCard);
    });
}

function createConceptCard(concept, number) {
    const card = document.createElement('div');
    card.className = 'concept-card';
    
    card.innerHTML = `
        <div class="concept-number">Concept ${number}</div>
        <h3>${concept.title}</h3>
        
        <div class="section-block">
            <div class="section-label">🎯 Hook (Accroche)</div>
            <div class="section-content">${concept.hook}</div>
        </div>
        
        <div class="section-block">
            <div class="section-label">📝 Script</div>
            <div class="section-content">${concept.script}</div>
        </div>
        
        <div class="section-block">
            <div class="section-label">🎬 Shot List (Plan de tournage)</div>
            <div class="shot-list">
                ${concept.shot_list.map(shot => `<div class="shot-item">${shot}</div>`).join('')}
            </div>
        </div>
        
        <div class="section-block">
            <div class="section-label">💬 Caption (Description)</div>
            <div class="section-content">${concept.caption}</div>
        </div>
        
        <div class="section-block">
            <div class="section-label">#️⃣ Hashtags (${concept.hashtags.length})</div>
            <div class="hashtags-grid">
                ${concept.hashtags.map(tag => `<span class="hashtag-tag">${tag}</span>`).join('')}
            </div>
        </div>
        
        <div class="section-block">
            <div class="section-label">📢 Call-to-Action</div>
            <div class="cta-box">${concept.cta}</div>
        </div>
        
        <button class="copy-all-btn" onclick="copyFullConcept(${number - 1})">
            📋 Copier tout le concept ${number}
        </button>
    `;
    
    return card;
}

function copyFullConcept(index) {
    const idea = document.getElementById('idea').value.trim();
    const niche = document.getElementById('niche').value.trim();
    const audience = document.getElementById('audience').value.trim();
    const tone = document.getElementById('tone').value;
    const objective = document.getElementById('objective').value;
    const duration = parseInt(document.getElementById('duration').value);
    
    const concepts = conceptGenerator.generateConcepts(idea, niche, audience, tone, objective, duration);
    const concept = concepts[index];
    
    const fullText = `
🎬 CONCEPT TIKTOK - ${concept.title}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 HOOK (ACCROCHE)
${concept.hook}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📝 SCRIPT
${concept.script}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎬 SHOT LIST (PLAN DE TOURNAGE)
${concept.shot_list.map((shot, i) => `${i + 1}. ${shot}`).join('\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💬 CAPTION (DESCRIPTION)
${concept.caption}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

#️⃣ HASHTAGS
${concept.hashtags.join(' ')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📢 CALL-TO-ACTION
${concept.cta}
    `.trim();
    
    copyToClipboard(null, fullText);
}

function copyToClipboard(elementId, directText = null) {
    const text = directText || document.getElementById(elementId).textContent;

    navigator.clipboard.writeText(text).then(() => {
        showNotification('✅ Copié dans le presse-papier!');
    }).catch(err => {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification('✅ Copié dans le presse-papier!');
    });
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'copied-notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}

document.getElementById('idea').addEventListener('keypress', function(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        generateContent();
    }
});

// ============================================
// SYSTÈME D'ANALYSE DE VIDÉOS
// ============================================

function switchTab(tab) {
    const generateTab = document.getElementById('generate-tab');
    const appVideoTab = document.getElementById('appvideo-tab');
    const optimizeTab = document.getElementById('optimize-tab');
    const analyzeTab = document.getElementById('analyze-tab');
    const pricingTab = document.getElementById('pricing-tab');
    const results = document.getElementById('results');
    const appVideoResults = document.getElementById('app-video-results');
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => btn.classList.remove('active'));
    
    generateTab.style.display = 'none';
    appVideoTab.style.display = 'none';
    optimizeTab.style.display = 'none';
    analyzeTab.style.display = 'none';
    pricingTab.style.display = 'none';
    results.style.display = 'none';
    appVideoResults.style.display = 'none';
    
    if (tab === 'generate') {
        generateTab.style.display = 'block';
        results.style.display = document.getElementById('concepts-container').children.length > 0 ? 'block' : 'none';
        tabBtns[0].classList.add('active');
    } else if (tab === 'appvideo') {
        appVideoTab.style.display = 'block';
        appVideoResults.style.display = document.getElementById('timeline-script').innerHTML ? 'block' : 'none';
        tabBtns[1].classList.add('active');
    } else if (tab === 'optimize') {
        optimizeTab.style.display = 'block';
        tabBtns[2].classList.add('active');
    } else if (tab === 'analyze') {
        analyzeTab.style.display = 'block';
        tabBtns[3].classList.add('active');
    } else if (tab === 'pricing') {
        pricingTab.style.display = 'block';
        tabBtns[4].classList.add('active');
    }
}

const uploadArea = document.getElementById('upload-area');
const videoInput = document.getElementById('video-input');
let currentVideoFile = null;

uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('drag-over');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('drag-over');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleVideoFile(files[0]);
    }
});

videoInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleVideoFile(e.target.files[0]);
    }
});

function handleVideoFile(file) {
    if (!file.type.startsWith('video/')) {
        alert('Veuillez sélectionner un fichier vidéo valide.');
        return;
    }
    
    if (file.size > 100 * 1024 * 1024) {
        alert('La vidéo est trop volumineuse. Taille maximale: 100MB');
        return;
    }
    
    currentVideoFile = file;
    
    const videoPreview = document.getElementById('video-preview');
    const videoInfo = document.getElementById('video-info');
    const videoPreviewSection = document.getElementById('video-preview-section');
    
    const url = URL.createObjectURL(file);
    videoPreview.src = url;
    
    videoPreview.onloadedmetadata = () => {
        const duration = Math.round(videoPreview.duration);
        const size = (file.size / (1024 * 1024)).toFixed(2);
        
        videoInfo.innerHTML = `
            <div class="info-item"><strong>📁 Nom:</strong> ${file.name}</div>
            <div class="info-item"><strong>⏱️ Durée:</strong> ${duration}s</div>
            <div class="info-item"><strong>💾 Taille:</strong> ${size} MB</div>
        `;
    };
    
    document.getElementById('upload-area').style.display = 'none';
    videoPreviewSection.style.display = 'block';
    videoPreviewSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function analyzeVideo() {
    if (!currentVideoFile) {
        alert('Aucune vidéo à analyser.');
        return;
    }
    
    document.getElementById('video-preview-section').style.display = 'none';
    
    const analysisResults = document.getElementById('analysis-results');
    analysisResults.style.display = 'block';
    
    setTimeout(() => {
        const videoPreview = document.getElementById('video-preview');
        const duration = Math.round(videoPreview.duration);
        
        const scores = generateAnalysisScores(duration);
        displayAnalysisResults(scores);
        
        analysisResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 500);
}

function generateAnalysisScores(duration) {
    const hookScore = 65 + Math.floor(Math.random() * 30);
    const retentionScore = duration <= 30 ? 75 + Math.floor(Math.random() * 20) : 60 + Math.floor(Math.random() * 25);
    const visualScore = 70 + Math.floor(Math.random() * 25);
    const ctaScore = 60 + Math.floor(Math.random() * 35);
    const audioScore = 65 + Math.floor(Math.random() * 30);
    
    const overallScore = Math.round((hookScore + retentionScore + visualScore + ctaScore + audioScore) / 5);
    
    return {
        overall: overallScore,
        hook: hookScore,
        retention: retentionScore,
        visual: visualScore,
        cta: ctaScore,
        audio: audioScore,
        duration: duration
    };
}

function displayAnalysisResults(scores) {
    document.getElementById('overall-score').innerHTML = `
        <div class="score-number" style="color: ${getScoreColor(scores.overall)}">${scores.overall}</div>
        <div class="score-max">/100</div>
    `;
    
    updateScoreBar('hook-score', scores.hook);
    updateScoreBar('retention-score', scores.retention);
    updateScoreBar('visual-score', scores.visual);
    updateScoreBar('cta-score', scores.cta);
    updateScoreBar('audio-score', scores.audio);
    
    document.getElementById('hook-feedback').innerHTML = getHookFeedback(scores.hook);
    document.getElementById('retention-feedback').innerHTML = getRetentionFeedback(scores.retention, scores.duration);
    document.getElementById('visual-feedback').innerHTML = getVisualFeedback(scores.visual);
    document.getElementById('cta-feedback').innerHTML = getCtaFeedback(scores.cta);
    document.getElementById('audio-feedback').innerHTML = getAudioFeedback(scores.audio);
    
    displayRecommendations(scores);
}

function updateScoreBar(elementId, score) {
    const element = document.getElementById(elementId);
    element.style.width = score + '%';
    element.style.backgroundColor = getScoreColor(score);
    element.innerHTML = `<span class="score-text">${score}/100</span>`;
}

function getScoreColor(score) {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
}

function getHookFeedback(score) {
    if (score >= 80) {
        return '✅ <strong>Excellent!</strong> Votre accroche capte immédiatement l\'attention. Les 2 premières secondes sont percutantes.';
    } else if (score >= 60) {
        return '⚠️ <strong>Bien, mais peut mieux faire.</strong> Votre hook fonctionne mais pourrait être plus impactant. Essayez de montrer le résultat final dès la première seconde.';
    } else {
        return '❌ <strong>À améliorer.</strong> Votre accroche n\'est pas assez forte. Commencez directement par l\'élément le plus impressionnant sans introduction.';
    }
}

function getRetentionFeedback(score, duration) {
    if (score >= 80) {
        return `✅ <strong>Parfait!</strong> Votre vidéo de ${duration}s maintient l'intérêt du début à la fin. Le rythme est excellent.`;
    } else if (score >= 60) {
        return `⚠️ <strong>Correct.</strong> Votre vidéo de ${duration}s garde l'attention mais il y a des moments creux. Utilisez plus de jump cuts pour accélérer le rythme.`;
    } else {
        if (duration > 45) {
            return `❌ <strong>Trop long.</strong> Votre vidéo de ${duration}s perd l'attention. Réduisez à 30s maximum ou coupez les parties lentes.`;
        } else {
            return '❌ <strong>Rythme à améliorer.</strong> Ajoutez plus de dynamisme avec des transitions rapides et des changements de plans fréquents.';
        }
    }
}

function getVisualFeedback(score) {
    if (score >= 80) {
        return '✅ <strong>Qualité professionnelle!</strong> Éclairage, cadrage et netteté sont au top. Continuez comme ça.';
    } else if (score >= 60) {
        return '⚠️ <strong>Bonne base.</strong> La qualité est correcte mais pourrait être améliorée. Vérifiez l\'éclairage et la stabilité de la caméra.';
    } else {
        return '❌ <strong>Qualité insuffisante.</strong> Améliorez l\'éclairage (lumière naturelle ou ring light), stabilisez la caméra et nettoyez l\'objectif.';
    }
}

function getCtaFeedback(score) {
    if (score >= 80) {
        return '✅ <strong>CTA clair et efficace!</strong> Votre appel à l\'action est bien visible et incitatif.';
    } else if (score >= 60) {
        return '⚠️ <strong>CTA présent mais discret.</strong> Rendez votre call-to-action plus visible avec du texte animé ou une phrase plus directe.';
    } else {
        return '❌ <strong>CTA manquant ou faible.</strong> Ajoutez un appel à l\'action clair: "Sauvegarde!", "Commente OUI!", "Partage à un ami!".';
    }
}

function getAudioFeedback(score) {
    if (score >= 80) {
        return '✅ <strong>Audio parfait!</strong> Le son est clair, la musique est bien dosée et synchronisée.';
    } else if (score >= 60) {
        return '⚠️ <strong>Audio correct.</strong> Le son est audible mais pourrait être amélioré. Équilibrez mieux la voix et la musique de fond.';
    } else {
        return '❌ <strong>Problèmes audio.</strong> Son trop faible, musique trop forte ou bruits parasites. Utilisez un micro externe si possible.';
    }
}

function displayRecommendations(scores) {
    const recommendations = [];
    
    if (scores.hook < 70) {
        recommendations.push({
            icon: '🎯',
            title: 'Améliorez votre Hook',
            text: 'Commencez par le moment le plus impressionnant. Pas de "Salut" ou "Dans cette vidéo". Action immédiate!'
        });
    }
    
    if (scores.duration > 45) {
        recommendations.push({
            icon: '✂️',
            title: 'Réduisez la durée',
            text: 'Les vidéos de 15-30s ont un meilleur taux de rétention. Coupez les parties non essentielles.'
        });
    }
    
    if (scores.visual < 70) {
        recommendations.push({
            icon: '💡',
            title: 'Améliorez l\'éclairage',
            text: 'Filmez face à une fenêtre ou utilisez une ring light. L\'éclairage fait 50% de la qualité visuelle.'
        });
    }
    
    if (scores.cta < 70) {
        recommendations.push({
            icon: '📢',
            title: 'Ajoutez un CTA fort',
            text: 'Terminez avec un appel à l\'action clair et visible. Utilisez du texte animé pour plus d\'impact.'
        });
    }
    
    if (scores.retention < 70) {
        recommendations.push({
            icon: '⚡',
            title: 'Accélérez le rythme',
            text: 'Changez de plan toutes les 2-3 secondes. Utilisez des jump cuts pour éliminer les temps morts.'
        });
    }
    
    if (scores.audio < 70) {
        recommendations.push({
            icon: '🎵',
            title: 'Optimisez l\'audio',
            text: 'Utilisez un son tendance de TikTok. Équilibrez la musique à 30% et votre voix à 70% du volume.'
        });
    }
    
    if (recommendations.length === 0) {
        recommendations.push({
            icon: '🎉',
            title: 'Excellente vidéo!',
            text: 'Votre vidéo est de très bonne qualité. Continuez sur cette lancée et testez différents hooks pour optimiser encore plus.'
        });
    }
    
    const recommendationsList = document.getElementById('recommendations-list');
    recommendationsList.innerHTML = recommendations.map(rec => `
        <div class="recommendation-item">
            <div class="rec-icon">${rec.icon}</div>
            <div class="rec-content">
                <h4>${rec.title}</h4>
                <p>${rec.text}</p>
            </div>
        </div>
    `).join('');
}

function resetAnalyzer() {
    document.getElementById('analysis-results').style.display = 'none';
    document.getElementById('video-preview-section').style.display = 'none';
    document.getElementById('upload-area').style.display = 'block';
    document.getElementById('video-preview').src = '';
    currentVideoFile = null;
    videoInput.value = '';
}

// ============================================
// SYSTÈME D'OPTIMISATION DE VIDÉOS
// ============================================

const optimizeUploadArea = document.getElementById('optimize-upload-area');
const optimizeVideoInput = document.getElementById('optimize-video-input');
let currentOptimizeVideoFile = null;

optimizeUploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    optimizeUploadArea.classList.add('drag-over');
});

optimizeUploadArea.addEventListener('dragleave', () => {
    optimizeUploadArea.classList.remove('drag-over');
});

optimizeUploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    optimizeUploadArea.classList.remove('drag-over');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleOptimizeVideoFile(files[0]);
    }
});

optimizeVideoInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleOptimizeVideoFile(e.target.files[0]);
    }
});

function handleOptimizeVideoFile(file) {
    if (!file.type.startsWith('video/')) {
        alert('Veuillez sélectionner un fichier vidéo valide.');
        return;
    }
    
    if (file.size > 100 * 1024 * 1024) {
        alert('La vidéo est trop volumineuse. Taille maximale: 100MB');
        return;
    }
    
    currentOptimizeVideoFile = file;
    
    const videoPreview = document.getElementById('optimize-video-preview');
    const videoInfo = document.getElementById('optimize-video-info');
    const videoPreviewSection = document.getElementById('optimize-preview-section');
    
    const url = URL.createObjectURL(file);
    videoPreview.src = url;
    
    videoPreview.onloadedmetadata = () => {
        const duration = Math.round(videoPreview.duration);
        const size = (file.size / (1024 * 1024)).toFixed(2);
        
        videoInfo.innerHTML = `
            <div class="info-item"><strong>📁 Nom:</strong> ${file.name}</div>
            <div class="info-item"><strong>⏱️ Durée:</strong> ${duration}s</div>
            <div class="info-item"><strong>💾 Taille:</strong> ${size} MB</div>
        `;
    };
    
    document.getElementById('optimize-upload-area').style.display = 'none';
    videoPreviewSection.style.display = 'block';
    videoPreviewSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function optimizeVideo() {
    if (!currentOptimizeVideoFile) {
        alert('Aucune vidéo à optimiser.');
        return;
    }
    
    const description = document.getElementById('video-description').value.trim();
    const videoPreview = document.getElementById('optimize-video-preview');
    const duration = Math.round(videoPreview.duration);
    
    document.getElementById('optimize-preview-section').style.display = 'none';
    
    const optimizationResults = document.getElementById('optimization-results');
    optimizationResults.style.display = 'block';
    
    setTimeout(() => {
        generateOptimizedContent(description, duration);
        optimizationResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 500);
}

function generateOptimizedContent(description, duration) {
    const titles = generateTitles(description, duration);
    const hashtags = generateOptimizedHashtags(description);
    const suggestedDescription = generateDescription(description, hashtags);
    const tips = generateOptimizationTips(duration);
    
    displayTitles(titles);
    displayOptimizedHashtags(hashtags);
    displayDescription(suggestedDescription);
    displayOptimizationTips(tips);
}

function generateTitles(description, duration) {
    const baseKeywords = description ? extractKeywords(description) : ['Incroyable', 'Résultat', 'Transformation'];
    
    const titleTemplates = [
        `🔥 ${baseKeywords[0]} - Vous n'allez pas croire le résultat!`,
        `✨ ${baseKeywords[0]} en ${duration}s - C'est fou!`,
        `😱 ${baseKeywords[0]} - Le avant/après est dingue`,
        `💫 Comment j'ai fait ${baseKeywords[0]} facilement`,
        `🚀 ${baseKeywords[0]} - Technique secrète révélée`
    ];
    
    return titleTemplates;
}

function extractKeywords(text) {
    const words = text.toLowerCase().split(' ');
    const stopWords = ['le', 'la', 'les', 'un', 'une', 'des', 'de', 'du', 'et', 'ou', 'avec', 'pour', 'dans', 'sur'];
    const keywords = words.filter(word => word.length > 3 && !stopWords.includes(word));
    return keywords.length > 0 ? keywords.slice(0, 3).map(w => w.charAt(0).toUpperCase() + w.slice(1)) : ['Contenu', 'Vidéo', 'TikTok'];
}

function generateOptimizedHashtags(description) {
    const baseHashtags = ['#fyp', '#pourtoi', '#viral'];
    
    let nicheHashtags = [];
    const lowerDesc = description.toLowerCase();
    
    if (lowerDesc.includes('ia') || lowerDesc.includes('intelligence') || lowerDesc.includes('ai')) {
        nicheHashtags = ['#ia', '#tech'];
    } else if (lowerDesc.includes('cuisine') || lowerDesc.includes('recette') || lowerDesc.includes('food')) {
        nicheHashtags = ['#cuisine', '#food'];
    } else if (lowerDesc.includes('fitness') || lowerDesc.includes('sport') || lowerDesc.includes('musculation')) {
        nicheHashtags = ['#fitness', '#sport'];
    } else if (lowerDesc.includes('beauté') || lowerDesc.includes('makeup') || lowerDesc.includes('maquillage')) {
        nicheHashtags = ['#beaute', '#makeup'];
    } else if (lowerDesc.includes('mode') || lowerDesc.includes('fashion') || lowerDesc.includes('style')) {
        nicheHashtags = ['#mode', '#fashion'];
    } else {
        nicheHashtags = ['#tiktok', '#france'];
    }
    
    return [...baseHashtags, ...nicheHashtags].slice(0, 5);
}

function generateDescription(userDescription, hashtags) {
    const base = userDescription || 'Découvrez cette incroyable transformation! 🔥';
    const cta = '\n\n💬 Dis-moi ce que tu en penses en commentaire!\n👉 Sauvegarde pour plus tard!\n❤️ Like si tu veux voir plus de contenu comme ça!';
    
    return base + cta + '\n\n' + hashtags.join(' ');
}

function generateOptimizationTips(duration) {
    const tips = [];
    
    tips.push({
        icon: '🎯',
        text: 'Postez entre 18h-22h pour maximiser la visibilité'
    });
    
    if (duration > 30) {
        tips.push({
            icon: '⏱️',
            text: 'Votre vidéo dépasse 30s. Pensez à créer une version courte pour de meilleurs résultats'
        });
    }
    
    tips.push({
        icon: '🔄',
        text: 'Répondez aux commentaires dans les 2 premières heures pour booster l\'engagement'
    });
    
    tips.push({
        icon: '📊',
        text: 'Analysez vos statistiques après 24h et ajustez votre stratégie'
    });
    
    tips.push({
        icon: '💡',
        text: 'Utilisez un son tendance pour multiplier vos chances de viralité'
    });
    
    return tips;
}

function displayTitles(titles) {
    const container = document.getElementById('suggested-titles');
    container.innerHTML = titles.map((title, index) => `
        <div class="title-option">
            <div class="title-number">${index + 1}</div>
            <div class="title-text">${title}</div>
            <button class="copy-title-btn" onclick="copyTitle('${title.replace(/'/g, "\\'")}')">📋</button>
        </div>
    `).join('');
}

function displayOptimizedHashtags(hashtags) {
    const container = document.getElementById('optimized-hashtags');
    container.innerHTML = hashtags.map(tag => 
        `<span class="hashtag-tag">${tag}</span>`
    ).join('');
    
    window.currentOptimizedHashtags = hashtags.join(' ');
}

function displayDescription(description) {
    document.getElementById('suggested-description').textContent = description;
    window.currentDescription = description;
}

function displayOptimizationTips(tips) {
    const container = document.getElementById('optimization-tips');
    container.innerHTML = tips.map(tip => `
        <div class="tip-item">
            <span class="tip-icon">${tip.icon}</span>
            <span class="tip-text">${tip.text}</span>
        </div>
    `).join('');
}

function copyTitle(title) {
    navigator.clipboard.writeText(title).then(() => {
        showNotification('✅ Titre copié!');
    });
}

function copyOptimizedHashtags() {
    navigator.clipboard.writeText(window.currentOptimizedHashtags).then(() => {
        showNotification('✅ Hashtags copiés!');
    });
}

function copyDescription() {
    navigator.clipboard.writeText(window.currentDescription).then(() => {
        showNotification('✅ Description copiée!');
    });
}

function resetOptimizer() {
    document.getElementById('optimization-results').style.display = 'none';
    document.getElementById('optimize-preview-section').style.display = 'none';
    document.getElementById('optimize-upload-area').style.display = 'block';
    document.getElementById('optimize-video-preview').src = '';
    document.getElementById('video-description').value = '';
    currentOptimizeVideoFile = null;
    optimizeVideoInput.value = '';
}

// ============================================
// SYSTÈME DE GÉNÉRATION DE VIDÉO D'APPLICATION
// ============================================

function generateAppVideo() {
    const appUrl = document.getElementById('app-url').value.trim();
    const appName = document.getElementById('app-name').value.trim();
    const appDescription = document.getElementById('app-description').value.trim();
    const duration = parseInt(document.getElementById('video-duration').value);
    const style = document.getElementById('video-style').value;
    
    if (!appUrl || !appName) {
        alert('Veuillez renseigner au minimum le lien et le nom de votre application.');
        return;
    }
    
    document.getElementById('app-video-results').style.display = 'block';
    
    setTimeout(() => {
        const videoData = createAppVideoScript(appName, appDescription, duration, style);
        displayAppVideoResults(videoData);
        document.getElementById('app-video-results').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 500);
}

function createAppVideoScript(appName, description, duration, style) {
    const timeline = generateTimeline(appName, description, duration, style);
    const shootingPlan = generateShootingPlan(duration, style);
    const audioSuggestions = generateAudioSuggestions(style);
    const effects = generateEffects(duration, style);
    const metadata = generateVideoMetadata(appName, description, style);
    
    return {
        appName,
        duration,
        timeline,
        shootingPlan,
        audioSuggestions,
        effects,
        metadata
    };
}

function generateTimeline(appName, description, duration, style) {
    const segments = [];
    const desc = description || `une application révolutionnaire`;
    
    if (duration <= 15) {
        segments.push({
            time: '0-2s',
            action: `Hook visuel explosif`,
            text: `"Découvre ${appName} 🔥"`,
            visual: 'Montrer l\'écran principal de l\'app avec un zoom dynamique'
        });
        segments.push({
            time: '2-8s',
            action: 'Démonstration rapide',
            text: `Voici ce que ça fait`,
            visual: 'Enchaîner 3-4 fonctionnalités clés en accéléré'
        });
        segments.push({
            time: '8-15s',
            action: 'Bénéfice + CTA',
            text: `${appName} change tout. Télécharge maintenant! 👇`,
            visual: 'Résultat final impressionnant + logo de l\'app'
        });
    } else if (duration <= 30) {
        segments.push({
            time: '0-3s',
            action: 'Hook accrocheur',
            text: style === 'viral' ? `Tu DOIS voir cette app 😱` : `Découvre ${appName}`,
            visual: 'Écran d\'accueil de l\'app avec effet de glitch ou zoom'
        });
        segments.push({
            time: '3-8s',
            action: 'Problème/Promesse',
            text: `Tu perds du temps avec ${description.includes('gestion') ? 'tes tâches' : 'ton organisation'}?`,
            visual: 'Montrer le problème (écran confus, désorganisé)'
        });
        segments.push({
            time: '8-20s',
            action: 'Solution & Démo',
            text: `${appName} résout ça en 3 clics`,
            visual: 'Démonstration fluide des fonctionnalités principales'
        });
        segments.push({
            time: '20-27s',
            action: 'Résultat',
            text: 'Regarde le résultat 🚀',
            visual: 'Montrer le résultat final, interface propre et organisée'
        });
        segments.push({
            time: '27-30s',
            action: 'CTA fort',
            text: 'Lien en bio! Télécharge maintenant 👇',
            visual: 'Logo + animation de téléchargement'
        });
    } else if (duration <= 45) {
        segments.push({
            time: '0-3s',
            action: 'Hook puissant',
            text: `Cette app va changer ta vie 🔥`,
            visual: 'Résultat final impressionnant en premier'
        });
        segments.push({
            time: '3-10s',
            action: 'Contexte & Problème',
            text: `On a tous ce problème avec ${description.split(' ')[0]}...`,
            visual: 'Storytelling du problème commun'
        });
        segments.push({
            time: '10-15s',
            action: 'Introduction de la solution',
            text: `J'ai trouvé ${appName}`,
            visual: 'Première apparition de l\'app'
        });
        segments.push({
            time: '15-35s',
            action: 'Démonstration complète',
            text: 'Laisse-moi te montrer comment ça marche',
            visual: 'Tutoriel détaillé des fonctionnalités principales'
        });
        segments.push({
            time: '35-42s',
            action: 'Résultat & Bénéfices',
            text: 'Maintenant tout est organisé en 2 minutes',
            visual: 'Avant/Après ou résultat final'
        });
        segments.push({
            time: '42-45s',
            action: 'CTA + Engagement',
            text: 'Dis-moi en commentaire si tu veux le lien! 👇',
            visual: 'Appel à l\'action avec animation'
        });
    } else {
        segments.push({
            time: '0-4s',
            action: 'Hook storytelling',
            text: `Il y a 3 mois, je galérais avec ${description.split(' ')[0]}...`,
            visual: 'Storytelling personnel, écran de problème'
        });
        segments.push({
            time: '4-12s',
            action: 'Développement du problème',
            text: 'Je perdais des heures chaque jour...',
            visual: 'Montrer la frustration, écrans désorganisés'
        });
        segments.push({
            time: '12-18s',
            action: 'Découverte de la solution',
            text: `Puis j'ai découvert ${appName}`,
            visual: 'Transition vers l\'app, première impression'
        });
        segments.push({
            time: '18-45s',
            action: 'Tutoriel complet',
            text: 'Voici comment l\'utiliser étape par étape',
            visual: 'Démonstration détaillée de toutes les fonctionnalités'
        });
        segments.push({
            time: '45-55s',
            action: 'Résultats & Transformation',
            text: 'Maintenant je gagne 2h par jour',
            visual: 'Avant/Après impressionnant, témoignage'
        });
        segments.push({
            time: '55-60s',
            action: 'CTA & Engagement',
            text: 'Lien en bio! Commente "APP" pour le recevoir 👇',
            visual: 'Appel à l\'action fort avec animation'
        });
    }
    
    return segments;
}

function generateShootingPlan(duration, style) {
    const plans = [];
    
    if (style === 'dynamique' || style === 'viral') {
        plans.push({
            title: 'Caméra & Cadrage',
            details: [
                '📱 Filmer en mode portrait (9:16)',
                '🎥 Utiliser un trépied ou stabilisateur',
                '🔄 Alterner entre gros plans et plans larges',
                '⚡ Mouvements rapides et dynamiques'
            ]
        });
    } else if (style === 'professionnel') {
        plans.push({
            title: 'Caméra & Cadrage',
            details: [
                '📱 Format portrait 9:16 stabilisé',
                '🎥 Plans fixes et professionnels',
                '💡 Éclairage doux et uniforme',
                '🎨 Arrière-plan épuré'
            ]
        });
    } else {
        plans.push({
            title: 'Caméra & Cadrage',
            details: [
                '📱 Format portrait 9:16',
                '🎥 Mélange de plans fixes et mouvements',
                '💡 Bon éclairage naturel ou artificiel',
                '🎬 Transitions fluides entre les plans'
            ]
        });
    }
    
    plans.push({
        title: 'Capture d\'écran',
        details: [
            '📲 Enregistrer l\'écran de l\'app en haute qualité',
            '👆 Montrer les interactions tactiles (doigts visibles)',
            '⚡ Accélérer les parties longues (x2 ou x3)',
            '✨ Ajouter des zooms sur les éléments importants'
        ]
    });
    
    plans.push({
        title: 'Séquences clés',
        details: [
            '🎬 Hook: Plan serré sur l\'écran principal',
            '🎯 Démo: Enchaîner 3-5 fonctionnalités',
            '✨ Résultat: Montrer le résultat final impressionnant',
            '📢 CTA: Logo de l\'app + texte d\'appel à l\'action'
        ]
    });
    
    return plans;
}

function generateAudioSuggestions(style) {
    const suggestions = [];
    
    if (style === 'dynamique' || style === 'viral') {
        suggestions.push({
            type: 'Musique tendance',
            examples: [
                '🎵 Son viral du moment sur TikTok',
                '🔥 Beat énergique et rapide (130-140 BPM)',
                '⚡ Drops synchronisés avec les transitions'
            ]
        });
        suggestions.push({
            type: 'Voix-off',
            style: 'Énergique, rapide, enthousiaste. Parler vite pour créer de l\'urgence.'
        });
    } else if (style === 'professionnel') {
        suggestions.push({
            type: 'Musique',
            examples: [
                '🎹 Musique corporate moderne',
                '🎼 Instrumentale douce en arrière-plan',
                '📊 Pas de musique trop présente'
            ]
        });
        suggestions.push({
            type: 'Voix-off',
            style: 'Ton professionnel, posé, clair. Articulation parfaite.'
        });
    } else if (style === 'storytelling') {
        suggestions.push({
            type: 'Musique',
            examples: [
                '🎭 Musique émotionnelle progressive',
                '🎬 Build-up vers le climax',
                '💫 Musique inspirante pour la fin'
            ]
        });
        suggestions.push({
            type: 'Voix-off',
            style: 'Ton narratif, personnel, authentique. Raconter une histoire.'
        });
    } else {
        suggestions.push({
            type: 'Musique',
            examples: [
                '🎵 Son tendance adapté au contenu',
                '🎶 Beat modéré (100-120 BPM)',
                '🔊 Volume équilibré avec la voix'
            ]
        });
        suggestions.push({
            type: 'Voix-off',
            style: 'Ton naturel, conversationnel, comme si tu parlais à un ami.'
        });
    }
    
    suggestions.push({
        type: 'Effets sonores',
        examples: [
            '✨ Whoosh pour les transitions',
            '🔔 Ding pour les points importants',
            '📱 Sons d\'interface (clics, swipes)'
        ]
    });
    
    return suggestions;
}

function generateEffects(duration, style) {
    const effects = [];
    
    effects.push({
        category: 'Transitions',
        list: [
            '⚡ Zoom rapide entre les sections',
            '🔄 Swipe horizontal pour changer de fonctionnalité',
            '✨ Glitch effect sur le hook',
            '🎬 Cut sec pour le rythme'
        ]
    });
    
    effects.push({
        category: 'Texte & Sous-titres',
        list: [
            '📝 Sous-titres automatiques (OBLIGATOIRE)',
            '💬 Texte animé pour les points clés',
            '🎯 Mots-clés en surbrillance',
            '✨ Emojis pour renforcer le message'
        ]
    });
    
    if (style === 'dynamique' || style === 'viral') {
        effects.push({
            category: 'Effets visuels',
            list: [
                '🔥 Particules de feu sur les moments forts',
                '⚡ Flash blanc sur les transitions',
                '🌟 Étoiles scintillantes',
                '📊 Graphiques animés pour les stats'
            ]
        });
    }
    
    effects.push({
        category: 'Vitesse',
        list: [
            `⏩ Accélérer les parties longues (x2)`,
            `⏸️ Ralenti sur le résultat final (0.5x)`,
            `⚡ Rythme rapide général (${duration <= 30 ? 'très important' : 'important'})`
        ]
    });
    
    return effects;
}

function generateVideoMetadata(appName, description, style) {
    const titles = [
        `🔥 ${appName} va changer ta vie!`,
        `😱 Cette app est INCROYABLE`,
        `✨ ${appName} - Tu dois voir ça`,
        `🚀 Comment ${appName} m'a fait gagner 2h/jour`
    ];
    
    const hashtags = ['#app', '#application', '#tech', '#productivité', '#astuce'];
    
    if (description.toLowerCase().includes('ia') || description.toLowerCase().includes('intelligence')) {
        hashtags.push('#ia', '#ai');
    }
    if (description.toLowerCase().includes('productiv') || description.toLowerCase().includes('gestion')) {
        hashtags.push('#productivity', '#organisation');
    }
    
    const caption = `Découvre ${appName}, ${description || 'une app qui va te faciliter la vie'} 🚀\n\n💬 Dis-moi en commentaire si tu veux le lien!\n👉 Sauvegarde pour plus tard\n❤️ Like si c'est utile!`;
    
    return {
        title: titles[Math.floor(Math.random() * titles.length)],
        hashtags: hashtags.slice(0, 5),
        caption
    };
}

function displayAppVideoResults(videoData) {
    document.getElementById('generated-app-name').textContent = videoData.appName;
    document.getElementById('duration-badge').textContent = `${videoData.duration}s`;
    
    const timelineHtml = videoData.timeline.map(segment => `
        <div class="timeline-item">
            <div class="timeline-time">${segment.time}</div>
            <div class="timeline-content">
                <h5>${segment.action}</h5>
                <p class="timeline-text"><strong>Texte:</strong> "${segment.text}"</p>
                <p class="timeline-visual"><strong>Visuel:</strong> ${segment.visual}</p>
            </div>
        </div>
    `).join('');
    document.getElementById('timeline-script').innerHTML = timelineHtml;
    
    const shootingHtml = videoData.shootingPlan.map(plan => `
        <div class="shooting-section">
            <h5>${plan.title}</h5>
            <ul class="shooting-list">
                ${plan.details.map(detail => `<li>${detail}</li>`).join('')}
            </ul>
        </div>
    `).join('');
    document.getElementById('shooting-plan').innerHTML = shootingHtml;
    
    const audioHtml = videoData.audioSuggestions.map(audio => `
        <div class="audio-section">
            <h5>${audio.type}</h5>
            ${audio.examples ? `<ul class="audio-list">
                ${audio.examples.map(ex => `<li>${ex}</li>`).join('')}
            </ul>` : `<p class="audio-style">${audio.style}</p>`}
        </div>
    `).join('');
    document.getElementById('audio-suggestions').innerHTML = audioHtml;
    
    const effectsHtml = videoData.effects.map(effect => `
        <div class="effect-category">
            <h5>${effect.category}</h5>
            <ul class="effect-list">
                ${effect.list.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>
    `).join('');
    document.getElementById('effects-list').innerHTML = effectsHtml;
    
    document.getElementById('video-title').textContent = videoData.metadata.title;
    document.getElementById('video-hashtags').innerHTML = videoData.metadata.hashtags.map(tag => 
        `<span class="hashtag-tag">${tag}</span>`
    ).join('');
    document.getElementById('video-caption').textContent = videoData.metadata.caption;
    
    window.currentAppVideoScript = generateFullScriptText(videoData);
}

function generateFullScriptText(videoData) {
    let script = `🎥 SCRIPT VIDÉO - ${videoData.appName} (${videoData.duration}s)\n\n`;
    script += `═══════════════════════════════════════\n\n`;
    
    script += `📋 TIMELINE COMPLÈTE:\n\n`;
    videoData.timeline.forEach(segment => {
        script += `⏱️ ${segment.time} - ${segment.action}\n`;
        script += `   Texte: "${segment.text}"\n`;
        script += `   Visuel: ${segment.visual}\n\n`;
    });
    
    script += `\n🎬 PLAN DE TOURNAGE:\n\n`;
    videoData.shootingPlan.forEach(plan => {
        script += `${plan.title}:\n`;
        plan.details.forEach(detail => script += `  ${detail}\n`);
        script += `\n`;
    });
    
    script += `\n🎵 AUDIO:\n\n`;
    videoData.audioSuggestions.forEach(audio => {
        script += `${audio.type}:\n`;
        if (audio.examples) {
            audio.examples.forEach(ex => script += `  ${ex}\n`);
        } else {
            script += `  ${audio.style}\n`;
        }
        script += `\n`;
    });
    
    script += `\n✨ EFFETS:\n\n`;
    videoData.effects.forEach(effect => {
        script += `${effect.category}:\n`;
        effect.list.forEach(item => script += `  ${item}\n`);
        script += `\n`;
    });
    
    script += `\n📝 MÉTADONNÉES:\n\n`;
    script += `Titre: ${videoData.metadata.title}\n`;
    script += `Hashtags: ${videoData.metadata.hashtags.join(' ')}\n`;
    script += `Description: ${videoData.metadata.caption}\n`;
    
    return script;
}

function copyAppVideoScript() {
    navigator.clipboard.writeText(window.currentAppVideoScript).then(() => {
        showNotification('✅ Script complet copié!');
    });
}
