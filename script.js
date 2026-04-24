const afinnLexicon = {
    "abandon": -2, "abandons": -2, "abandoned": -2, "abandonment": -2, "abductions": -2,
    "abortion": -2, "abortions": -2, "abrade": -1, "abuses": -3, "abusive": -3,
    "accept": 2, "accepted": 2, "accepting": 2, "accepts": 2, "accident": -2,
    "accidental": -1, "accidentally": -1, "accidents": -2, "accomplish": 2, "accomplished": 2,
    "accomplishes": 2, "accurate": 2, "acknowledge": 1, "acknowledged": 1, "acknowledges": 1,
    "acquire": 2, "acquires": 2, "acquistion": 2, "acrobat": 2, "actress": 1,
    "acts": 1, "addict": -2, "addicted": -2, "addicting": -2, "addicts": -2,
    "adequate": 1, "adjust": 1, "adjusted": 1, "adjusts": 1, "admire": 3, "admires": 3,
    "admiring": 3, "adventurous": 2, "affection": 3, "affectionate": 3, "afflict": -2,
    "afflicts": -2, "affordable": 2, "afraid": -2, "aggravated": -2, "aggravating": -2,
    "aggravation": -2, "aggressive": -2, "aggressively": -2, "agree": 2, "agreed": 2,
    "agrees": 2, "agressive": -2, "agonizing": -2, "agony": -2, "alarm": -2, "alarmed": -2,
    "alarming": -2, "album": 1, "alcohol": -1, "alert": 1, "alive": 2, "alone": -1,
    "amazed": 4, "amazing": 4, "ambiguity": -1, "ambiguous": -1, "ambition": 2, "ambitious": 2,
    "amuse": 3, "amused": 3, "amusement": 3, "amusing": 3, "anger": -3, "angering": -3,
    "angry": -3, "anguish": -3, "annoy": -2, "annoyed": -2, "annoying": -2, "annoys": -2,
    "anxious": -2, "apologetic": -1, "apologize": -1, "apology": -1, "appalling": -3,
    "appeal": 1, "appealing": 2, "appears": 0, "appetite": 1, "appetizing": 2, "applaud": 2,
    "applause": 2, "apply": 1, "appoint": 1, "appreciate": 2, "appreciated": 2, "appreciates": 2,
    "approach": 1, "appropriate": 1, "approve": 2, "approved": 2, "approves": 2, "armageddon": -4,
    "artistic": 2, "assault": -3, "assaults": -3, "assure": 1, "assured": 1, "assures": 1,
    "astonish": 3, "astonishing": 3, "astonished": 3, "athletic": 2, "atrocious": -3, "attacked": -3,
    "attacks": -3, "attractive": 2, "authentic": 2, "available": 1, "average": 0, "avoid": -1,
    "avoided": -1, "avoids": -1, "awful": -3, "awkward": -1, "bachelor": 1, "bad": -2, "badly": -2,
    "baffled": -1, "balanced": 1, "ban": -2, "band": 1, "bankrupt": -3, "bankruptcy": -3,
    "barely": -1, "barrier": -1, "beaten": -2, "beauty": 3, "because": 0, "become": 0, "becomes": 0,
    "becoming": 0, "before": 0, "behavior": 0, "being": 0, "believe": 1, "believes": 1, "belong": 1,
    "belongs": 1, "beneath": -1, "benefit": 2, "benefits": 2, "benefited": 2, "best": 3, "better": 2,
    "between": 0, "beyond": 0, "biased": -1, "big": 1, "bigot": -2, "bigoted": -2, "bigotry": -2,
    "billion": 2, "birth": 1, "black": 0, "blame": -2, "blamed": -2, "blaming": -2, "bland": -1,
    "blank": 0, "blast": 2, "blatant": -1, "bleak": -2, "bless": 3, "blessed": 3, "blessing": 3,
    "blind": -1, "bliss": 3, "blissful": 3, "block": -1, "blocked": -1, "blog": 0, "bloody": -2,
    "blown": 1, "blue": 0, "body": 0, "bold": 1, "bomb": -3, "bond": 1, "bonus": 2, "book": 1,
    "bore": -2, "bored": -2, "boredom": -2, "boring": -2, "born": 1, "borrow": -1, "boss": 0,
    "bother": -1, "bothered": -1, "bothers": -1, "bottle": 0, "bottom": -1, "bounce": 1, "bowel": 0,
    "brain": 0, "brave": 2, "bravery": 2, "break": -1, "breakdown": -2, "breakthrough": 3, "bright": 2,
    "brilliant": 3, "broke": -2, "broken": -2, "bronze": 1, "brother": 1, "brown": 0, "brush": 0,
    "budget": 0, "bug": -1, "build": 1, "building": 1, "built": 1, "bullshit": -3, "bunch": 1,
    "burden": -2, "bureaucratic": -1, "burn": -2, "burned": -2, "burning": -2, "burst": 1, "business": 1,
    "busy": 0, "but": 0, "butter": 1, "buy": 1, "buying": 1, "bypass": -1, "cable": 0, "calculate": 0,
    "call": 0, "calm": 2, "cancer": -3, "candidate": 1, "capital": 1, "captain": 1, "capture": 1,
    "car": 1, "carbon": 0, "care": 1, "career": 1, "careful": 1, "carefully": 1, "caring": 2, "carry": 0,
    "catch": 1, "category": 0, "cater": 1, "cause": 0, "caused": 0, "causes": 0, "celebrate": 3,
    "celebrated": 3, "celebration": 3, "celebrity": 1, "challenge": 1, "challenged": 1, "challenging": 1,
    "champion": 3, "chance": 1, "change": 0, "changed": 0, "changes": 0, "changing": 0, "chaos": -2,
    "chaotic": -2, "charge": 0, "charm": 2, "charming": 2, "chart": 0, "chase": 1, "cheap": -1, "cheat": -2,
    "cheated": -2, "cheating": -2, "check": 0, "cheer": 3, "cheered": 3, "cheerful": 3, "cheering": 3,
    "chemical": 0, "cherish": 3, "chief": 1, "child": 1, "childish": -1, "children": 1, "chill": 1,
    "chilly": -1, "choose": 1, "chose": 1, "chosen": 1, "chronic": -2, "circumstance": 0, "citizen": 1,
    "city": 0, "civil": 1, "claim": 0, "clarity": 2, "class": 0, "classic": 2, "clean": 2, "clear": 2,
    "clearly": 2, "clerk": 0, "clever": 2, "click": 0, "client": 1, "climate": 0, "climb": 1, "cling": -1,
    "clock": 0, "close": 0, "closed": 0, "closer": 0, "closest": 0, "closure": 0, "clothes": 0, "cloud": 0,
    "cloudy": -1, "club": 1, "cluster": 0, "coach": 1, "coal": 0, "coast": 0, "code": 0, "coffee": 1,
    "coherent": 2, "coin": 0, "cold": -1, "collaborate": 2, "collaboration": 2, "collapse": -2, "colleague": 1,
    "collect": 1, "collected": 1, "collection": 1, "collective": 1, "college": 1, "collide": -1, "collision": -1,
    "colony": 0, "combination": 0, "combine": 0, "come": 0, "comes": 0, "comfort": 2, "comfortable": 2,
    "coming": 0, "command": 1, "commander": 1, "comment": 0, "commerce": 1, "commission": 1, "commit": 0,
    "committee": 0, "common": 1, "communicate": 1, "communication": 1, "community": 1, "compact": 1, "company": 1,
    "compare": 0, "compete": 1, "competent": 2, "competition": 1, "competitive": 1, "complain": -2, "complained": -2,
    "complaining": -2, "complaint": -2, "complete": 2, "completely": 0, "complex": -1, "complicate": -1, "complicated": -1,
    "comply": 0, "component": 0, "comprehend": 0, "comprehensive": 2, "comprise": 0, "compromise": -1, "concept": 0,
    "concern": 0, "concerned": 0, "concerning": 0, "conciliate": 1, "conclude": 0, "concrete": 1, "condemn": -2,
    "condition": 0, "conduct": 0, "confer": 1, "confess": 0, "confidence": 2, "confident": 2, "confidential": 1,
    "confine": -1, "confirm": 1, "conflict": -2, "confront": -1, "confusion": -1, "congratulate": 3, "congratulations": 3,
    "connect": 1, "connection": 1, "conscience": 1, "conscious": 1, "consent": 1, "conserve": 1, "consider": 0,
    "considerable": 1, "considered": 0, "consist": 0, "consistent": 1, "console": 1, "conspire": -1, "constant": 0,
    "constitute": 0, "constrain": -1, "construct": 1, "consult": 1, "consume": 0, "consumer": 0, "contact": 0,
    "contain": 0, "contemplate": 0, "contemporary": 0, "contend": 0, "content": 1, "contest": 1, "context": 0,
    "continent": 0, "continue": 1, "contract": 0, "contradict": -1, "contrary": 0, "contrast": 0, "contribute": 1,
    "control": 0, "controversial": -1, "controversy": -1, "convenient": 2, "convention": 0, "conventional": 0,
    "converge": 1, "conversation": 1, "convert": 0, "convict": -2, "convince": 1, "cook": 1, "cool": 2, "cooperate": 2,
    "cooperation": 2, "cope": 1, "copy": 0, "core": 0, "corporate": 1, "correct": 2, "correspond": 0, "corridor": 0,
    "corrupt": -3, "cost": 0, "council": 0, "counsel": 1, "count": 0, "counter": 0, "country": 1, "courage": 3,
    "courageous": 3, "course": 0, "court": 0, "cover": 0, "coward": -2, "crack": -1, "craft": 1, "crash": -3,
    "crazy": -1, "cream": 1, "create": 2, "creates": 2, "creation": 2, "creative": 3, "credible": 2, "crime": -3,
    "criminal": -3, "crisis": -2, "criterion": 0, "critic": -1, "critical": 0, "criticism": -2, "criticize": -2,
    "cry": -1, "crystal": 2, "cultivate": 2, "cultural": 1, "culture": 1, "cunning": -1, "cure": 2, "curious": 1,
    "current": 0, "curse": -3, "curtail": -1, "curve": 0, "custom": 0, "customer": 1, "cut": -1, "cute": 2, "cycle": 0,
    "daily": 0, "damage": -2, "damaged": -2, "danger": -2, "dangerous": -2, "dare": 1, "dark": -1, "darkness": -2,
    "data": 0, "dead": -3, "deadline": -1, "deaf": -1, "deal": 0, "dear": 2, "death": -3, "debate": 0, "debt": -2,
    "decade": 0, "decay": -2, "deceive": -2, "decent": 2, "decide": 1, "decides": 1, "decision": 1, "deck": 0,
    "declare": 1, "decline": -1, "decorate": 1, "decrypt": 0, "dedicate": 2, "dedicated": 2, "deduce": 0, "defeat": -2,
    "defend": 1, "defense": 1, "deficit": -2, "define": 0, "definite": 1, "definitely": 1, "defy": -1, "degree": 0,
    "delay": -1, "delays": -1, "delegate": 1, "deliberate": 0, "delicate": 1, "delicious": 3, "delight": 3, "delightful": 3,
    "deliver": 1, "demand": 0, "democracy": 2, "demonstrate": 1, "deny": -1, "depart": 0, "depend": 0, "depict": 0,
    "deposit": 1, "depress": -2, "depressed": -2, "depression": -3, "deprive": -2, "depth": 0, "deputy": 1, "derive": 0,
    "descend": -1, "describe": 0, "desert": -1, "deserve": 1, "design": 1, "designer": 1, "desire": 2, "desk": 0,
    "despair": -3, "desperate": -2, "despite": 0, "destiny": 1, "destroy": -3, "destruction": -3, "detach": -1, "detail": 0,
    "detect": 0, "deteriorate": -2, "determine": 1, "develop": 1, "deviate": -1, "device": 0, "devil": -3, "devise": 1,
    "devote": 2, "diagnose": 0, "dialect": 0, "dialog": 1, "diameter": 0, "dictate": 0, "die": -3, "diet": 0, "differ": 0,
    "difference": 0, "different": 0, "difficult": -1, "difficulty": -1, "dig": 0, "digital": 1, "dignity": 2, "dilemma": -1,
    "diligent": 2, "dine": 1, "dinner": 1, "direct": 1, "disagree": -1, "disappear": -1, "disappoint": -2, "disappointed": -2,
    "disappointing": -2, "disaster": -3, "discard": -1, "discern": 0, "discharge": 0, "discipline": 1, "disclose": 0,
    "discount": 1, "discourage": -2, "discover": 2, "discovery": 2, "discriminate": -2, "discuss": 1, "disease": -2,
    "disgust": -3, "disgusting": -3, "dish": 0, "dismiss": -1, "disorder": -2, "dispatch": 0, "disperse": 0, "display": 0,
    "dispose": 0, "dispute": -1, "disrupt": -2, "distance": 0, "distinct": 1, "distinguish": 1, "distort": -1, "distract": -1,
    "distress": -2, "distribute": 0, "district": 0, "disturb": -1, "ditch": -1, "dive": 1, "diverse": 1, "divide": 0,
    "divine": 3, "division": 0, "divorce": -2, "doctrine": 0, "document": 0, "domain": 0, "domestic": 1, "dominant": 1,
    "dominate": 1, "donate": 2, "double": 0, "doubt": -1, "dough": 0, "down": -1, "download": 0, "downturn": -2, "dozen": 0,
    "draft": 0, "drag": -1, "drain": -1, "drama": 1, "drastic": -1, "draw": 1, "dream": 2, "dress": 1, "drift": 0,
    "drill": 0, "drink": 1, "drive": 1, "drop": -1, "drought": -2, "drown": -2, "drug": -1, "drum": 0, "dry": 0, "dubious": -1,
    "due": 0, "dull": -1, "dumb": -2, "dump": -2, "duplicate": 0, "durable": 1, "duration": 0, "during": 0, "dusk": 0,
    "dust": 0, "duty": 1, "dwell": 0, "dynamic": 1, "each": 0, "eager": 2, "ear": 0, "early": 1, "earn": 2, "earnest": 2,
    "earth": 1, "ease": 1, "east": 0, "easy": 2, "eat": 1, "echo": 0, "ecology": 1, "economic": 1, "economy": 1, "edge": 0,
    "edition": 0, "editor": 0, "educate": 1, "education": 2, "effect": 0, "effective": 2, "efficiency": 2, "efficient": 2,
    "effort": 1, "egg": 0, "eight": 0, "either": 0, "elaborate": 1, "elder": 1, "elect": 1, "election": 1, "electric": 1,
    "elegant": 2, "element": 0, "elementary": 1, "elephant": 1, "eliminate": -1, "else": 0, "email": 0, "embargo": -1,
    "embarrass": -2, "embrace": 2, "emerge": 1, "emotion": 1, "emotional": 1, "emperor": 1, "emphasis": 1, "emphasize": 1,
    "empire": 1, "employ": 1, "employee": 1, "employer": 1, "employment": 1, "empty": -1, "enable": 1, "encounter": 0,
    "encourage": 2, "end": 0, "endanger": -2, "endeavor": 1, "endless": 0, "endorse": 2, "enemy": -2, "energy": 2, "enforce": 1,
    "engage": 1, "engine": 1, "engineer": 1, "enhance": 2, "enjoy": 3, "enjoyable": 3, "enlarge": 1, "enlighten": 2,
    "enormous": 2, "enough": 1, "enrich": 2, "enroll": 1, "ensure": 1, "enter": 1, "entertain": 2, "entertaining": 2,
    "enthusiasm": 3, "enthusiastic": 3, "entire": 1, "entitle": 1, "entrance": 1, "entry": 0, "envelope": 0, "environment": 1,
    "envy": -1, "episode": 1, "equal": 2, "equity": 2, "equivalent": 1, "error": -2, "escape": 1, "especially": 0, "essay": 1,
    "essence": 1, "essential": 2, "establish": 1, "estate": 1, "estimate": 0, "ethics": 1, "evaluate": 0, "even": 0,
    "evening": 0, "event": 1, "eventual": 1, "ever": 0, "every": 0, "everybody": 0, "everyone": 0, "everything": 0, "evidence": 1,
    "evident": 1, "evil": -3, "evolution": 1, "evolve": 1, "exactly": 0, "exaggerate": -1, "examine": 1, "example": 0,
    "exceed": 1, "excellent": 3, "except": 0, "excerpt": 0, "excess": -1, "exchange": 1, "excite": 3, "excited": 3,
    "excitement": 3, "exciting": 3, "exclaim": 1, "exclude": -1, "exclusive": 1, "execute": 1, "executive": 1, "exemplify": 1,
    "exercise": 1, "exert": 1, "exhaust": -2, "exhibit": 1, "exhibition": 1, "exist": 0, "existence": 0, "expand": 1,
    "expect": 1, "expectation": 1, "expedition": 1, "expend": 0, "expense": 0, "expensive": -1, "experience": 1, "experiment": 1,
    "expert": 2, "explain": 1, "explicit": 1, "explode": -2, "exploit": 0, "explore": 2, "explosion": -2, "export": 1,
    "expose": 0, "exposure": 0, "express": 1, "expression": 1, "extend": 1, "extension": 1, "extensive": 1, "extent": 0,
    "external": 0, "extra": 1, "extraordinary": 3, "extreme": -1, "eye": 0, "fabric": 0, "face": 0, "facilitate": 1, "fact": 0,
    "factor": 0, "factory": 0, "faculty": 1, "fade": -1, "fail": -2, "failing": -2, "failure": -2, "fair": 2, "faith": 2,
    "faithful": 2, "fall": -1, "false": -1, "fame": 2, "familiar": 1, "family": 2, "famine": -3, "famous": 2, "fan": 1,
    "fancy": 2, "fantastic": 3, "fantasy": 2, "far": 0, "fare": 0, "farm": 1, "fashion": 1, "fast": 1, "fat": -1, "fatal": -3,
    "fate": 0, "father": 1, "fault": -1, "favor": 2, "favorite": 3, "fear": -2, "fears": -2, "feat": 2, "federal": 1, "fee": 0,
    "feed": 1, "feel": 0, "feeling": 1, "fellow": 1, "female": 0, "fence": 0, "festival": 2, "fetch": 1, "fever": -1, "few": 0,
    "fiber": 0, "fiction": 1, "field": 0, "fierce": -1, "fight": -1, "figure": 0, "file": 0, "fill": 1, "film": 1, "filter": 0,
    "final": 1, "finally": 1, "finance": 1, "find": 1, "finding": 1, "fine": 2, "finger": 0, "finish": 1, "fire": -1, "firm": 1,
    "first": 1, "fish": 0, "fit": 1, "five": 0, "fix": 1, "flag": 0, "flame": -1, "flash": 1, "flat": 0, "flavor": 1, "flee": -1,
    "flesh": 0, "flexible": 2, "flight": 1, "fling": 0, "float": 1, "flood": -1, "floor": 0, "flow": 1, "flower": 2, "fly": 1,
    "focus": 1, "fog": -1, "fold": 0, "follow": 1, "food": 1, "fool": -2, "foolish": -2, "foot": 0, "for": 0, "forbid": -1,
    "force": 0, "forecast": 0, "forest": 1, "forever": 1, "forget": -1, "forgive": 2, "form": 0, "formal": 1, "format": 0,
    "formation": 1, "former": 0, "formula": 0, "fortune": 2, "forward": 1, "fossil": 0, "foster": 2, "found": 1, "foundation": 1,
    "fountain": 2, "four": 0, "fox": 0, "fraction": 0, "fragment": -1, "frame": 0, "framework": 1, "frank": 1, "fraud": -3,
    "free": 2, "freedom": 3, "freeze": -1, "frequency": 0, "fresh": 2, "friend": 3, "friendly": 3, "friendship": 3,
    "frighten": -2, "frightening": -2, "from": 0, "front": 0, "frost": -1, "fruit": 1, "frustrate": -2, "frustrating": -2,
    "frustration": -2, "fuel": 1, "fulfill": 2, "full": 1, "fun": 3, "function": 1, "fund": 1, "fundamental": 2, "funeral": -2,
    "funny": 2, "furnish": 1, "furniture": 1, "further": 1, "future": 2, "gain": 2, "gallery": 1, "game": 1, "gang": -1, "gap": 0,
    "garbage": -2, "garden": 1, "garlic": 0, "gas": 0, "gasp": -1, "gate": 0, "gather": 1, "gauge": 0, "gay": 2, "gaze": 1,
    "gear": 0, "gender": 0, "gene": 0, "general": 1, "generate": 1, "generous": 3, "genius": 3, "gentle": 2, "gentleman": 2,
    "genuine": 2, "germ": -1, "gesture": 1, "get": 0, "ghost": 0, "giant": 2, "gift": 3, "gifted": 3, "girl": 1, "give": 1,
    "given": 0, "glad": 3, "glance": 1, "glass": 0, "glimpse": 0, "globe": 1, "gloom": -2, "gloomy": -2, "glory": 3, "glossy": 1,
    "glove": 0, "glow": 2, "glue": 0, "go": 0, "goal": 2, "god": 2, "gold": 2, "golden": 2, "golf": 1, "good": 2, "goodbye": -1,
    "goodness": 2, "goods": 1, "google": 1, "govern": 1, "government": 1, "governor": 1, "grab": 0, "grace": 2, "grade": 1,
    "gradual": 1, "graduate": 1, "grain": 0, "grammar": 0, "grand": 2, "grant": 2, "grape": 1, "graph": 0, "grasp": 1, "grass": 1,
    "grateful": 3, "grave": -2, "gray": 0, "great": 3, "green": 1, "greet": 2, "greeting": 2, "grief": -3, "grieve": -2,
    "grin": 2, "grip": 1, "groan": -2, "groom": 1, "gross": -1, "ground": 0, "group": 1, "grow": 1, "growth": 2, "guarantee": 2,
    "guard": 1, "guess": 0, "guest": 1, "guide": 2, "guideline": 1, "guilt": -2, "guilty": -2, "guitar": 1, "gun": -2, "guy": 1,
    "habit": 0, "hair": 0, "half": 0, "hall": 0, "hand": 0, "handle": 1, "handsome": 2, "hang": 0, "happen": 0, "happiness": 3,
    "happy": 3, "harbor": 1, "hard": 0, "hardship": -2, "harm": -2, "harmony": 2, "harvest": 2, "hat": 0, "hate": -3, "hatred": -3,
    "haunt": -2, "have": 0, "he": 0, "head": 0, "headache": -2, "heal": 2, "health": 2, "healthy": 2, "hear": 0, "heart": 1,
    "heat": 0, "heaven": 3, "heavy": -1, "heel": 0, "height": 0, "heir": 1, "helicopter": 1, "hell": -3, "hello": 1, "help": 2,
    "helpful": 2, "helpless": -2, "hen": 0, "hence": 0, "her": 0, "herb": 1, "here": 0, "heritage": 1, "hero": 3, "heroic": 3,
    "hesitate": -1, "hide": -1, "high": 2, "highlight": 2, "highly": 2, "highway": 0, "hijack": -3, "hike": 1, "hill": 0, "hint": 1,
    "hip": 0, "hire": 1, "history": 1, "hit": -1, "hobby": 1, "hold": 0, "hole": -1, "holiday": 2, "holy": 2, "home": 2,
    "homework": 0, "honest": 2, "honesty": 2, "honor": 2, "hook": 0, "hope": 2, "hopeful": 2, "hopeless": -3, "horizon": 1,
    "horrible": -3, "horror": -3, "horse": 1, "hospital": 1, "host": 1, "hot": 1, "hotel": 1, "hour": 0, "house": 1, "household": 1,
    "housing": 1, "how": 0, "however": 0, "huge": 2, "human": 1, "humble": 2, "humor": 2, "hunger": -1, "hungry": -1, "hunt": 0,
    "hurry": -1, "hurt": -2, "husband": 1, "hydro": 0, "ice": 0, "idea": 1, "ideal": 2, "identical": 1, "identify": 1, "identity": 1,
    "idle": -1, "if": 0, "ignore": -1, "ill": -2, "illegal": -2, "illness": -2, "illustrate": 1, "image": 1, "imaginary": 0,
    "imagination": 2, "imagine": 2, "immediate": 1, "immense": 2, "immigrant": 1, "impact": 1, "implement": 1, "imply": 0, "import": 1,
    "impose": 0, "impress": 2, "impression": 2, "impressive": 3, "improve": 2, "improvement": 2, "impulse": 0, "in": 0, "incentive": 2,
    "inch": 0, "incident": 0, "include": 1, "including": 1, "income": 1, "increase": 1, "increasing": 1, "incredible": 3, "indeed": 1,
    "independence": 2, "independent": 2, "index": 0, "indicate": 1, "individual": 1, "indoor": 0, "industrial": 1, "industry": 1,
    "inevitable": 0, "infant": 1, "infect": -2, "inferior": -2, "inflation": -1, "influence": 1, "inform": 1, "information": 1,
    "ingredient": 0, "inhabit": 0, "initial": 1, "injure": -2, "injury": -2, "inner": 0, "innocent": 2, "input": 0, "inquire": 1,
    "insect": 0, "inside": 0, "insight": 2, "insist": 1, "inspect": 1, "inspire": 3, "install": 1, "instance": 0, "instant": 1,
    "instead": 0, "instinct": 1, "institute": 1, "institution": 1, "instruction": 1, "instructor": 1, "insurance": 1, "integrate": 1,
    "integrity": 2, "intellectual": 2, "intelligence": 2, "intend": 1, "intense": 1, "intent": 1, "interact": 1, "interest": 1,
    "interfere": -1, "interior": 0, "internal": 0, "international": 1, "internet": 1, "interpreter": 1, "interval": 0, "interview": 1,
    "intimate": 2, "introduce": 1, "introduction": 1, "invade": -2, "invalid": -1, "invent": 2, "invest": 1, "investigate": 1,
    "investment": 1, "invisible": 0, "invite": 2, "involve": 0, "iron": 0, "island": 1, "isolate": -1, "issue": 0, "it": 0, "item": 0,
    "its": 0, "itself": 0, "jacket": 0, "jail": -2, "jazz": 1, "jealous": -2, "jeans": 0, "jet": 1, "jewel": 2, "job": 1, "jog": 1,
    "join": 1, "joint": 1, "joke": 2, "journal": 1, "journalist": 1, "journey": 2, "joy": 3, "judge": 1, "juice": 1, "jump": 1,
    "junction": 0, "junior": 1, "jury": 1, "just": 0, "justice": 2, "justify": 1, "keep": 1, "key": 1, "kick": 0, "kid": 1, "kill": -3,
    "killer": -3, "kind": 2, "king": 2, "kingdom": 2, "kiss": 2, "kitchen": 1, "knee": 0, "knife": 0, "knock": 0, "knot": 0, "know": 1,
    "knowledge": 2, "lab": 1, "label": 0, "labor": 1, "lack": -1, "lad": 0, "ladder": 0, "lady": 1, "lake": 1, "lamb": 1, "lamp": 1,
    "land": 1, "landscape": 2, "lane": 0, "language": 1, "large": 1, "last": 0, "late": -1, "latest": 1, "latter": 0, "laugh": 2,
    "laughter": 2, "launch": 1, "laundry": 0, "lavatory": 0, "law": 1, "lawn": 0, "lawyer": 1, "lay": 0, "layer": 0, "lazy": -1, "lead": 1,
    "leader": 2, "leadership": 2, "leaf": 0, "league": 1, "lean": 0, "leap": 1, "learn": 2, "leather": 0, "leave": 0, "lecture": 1,
    "left": -1, "leg": 0, "legal": 1, "legend": 2, "legislature": 1, "leisure": 1, "lemon": 1, "lend": 1, "length": 0, "lens": 0,
    "less": -1, "lesson": 1, "let": 0, "letter": 1, "level": 0, "liberal": 1, "liberty": 3, "librarian": 1, "library": 1, "license": 1,
    "lid": 0, "lie": -1, "life": 2, "lift": 1, "light": 2, "like": 2, "likely": 1, "limb": 0, "limit": 0, "limitation": -1, "limited": 0,
    "line": 0, "link": 1, "lion": 1, "lip": 0, "liquid": 0, "list": 0, "listen": 1, "literacy": 2, "literal": 0, "literature": 2,
    "litter": -1, "little": 0, "live": 2, "liver": 0, "living": 2, "load": 0, "loan": 0, "lobby": 0, "local": 1, "locate": 1, "location": 1,
    "lock": 0, "lodge": 1, "log": 0, "logic": 1, "lonely": -2, "long": 0, "look": 0, "loose": -1, "lord": 2, "lorry": 0, "lose": -2,
    "loss": -2, "lot": 0, "loud": 0, "love": 3, "lovely": 3, "lover": 3, "low": -1, "lower": -1, "loyal": 2, "luck": 1, "lucky": 2,
    "luggage": 0, "lunch": 1, "lung": 0, "machine": 1, "mad": -2, "magazine": 1, "magic": 2, "magical": 3, "magnificent": 3, "maid": 0,
    "mail": 1, "main": 1, "maintain": 1, "major": 1, "majority": 1, "make": 1, "male": 0, "mall": 1, "man": 1, "manage": 1, "manager": 1,
    "mankind": 1, "manner": 0, "manual": 0, "manufacture": 1, "many": 0, "map": 1, "march": 1, "margin": 1, "mark": 1, "market": 1,
    "marriage": 2, "married": 2, "marry": 2, "mask": 0, "mass": 0, "master": 2, "match": 1, "mate": 1, "material": 0, "math": 1, "matter": 0,
    "mature": 2, "max": 0, "maximum": 1, "may": 0, "maybe": 0, "mayor": 1, "me": 0, "meal": 1, "mean": 0, "meaning": 1, "meantime": 0,
    "measure": 1, "meat": 0, "mechanic": 1, "mechanism": 1, "media": 1, "medical": 1, "meet": 1, "meeting": 1, "melody": 2, "melt": 0,
    "member": 1, "memory": 1, "mental": 1, "mention": 1, "menu": 0, "mercy": 2, "mere": 0, "merely": 0, "merge": 0, "merit": 2, "merry": 2,
    "mess": -2, "message": 1, "metal": 0, "method": 1, "metropolitan": 1, "middle": 0, "midnight": 0, "might": 0, "mild": 1, "military": 1,
    "milk": 0, "mill": 0, "million": 2, "mind": 1, "mine": 0, "mineral": 0, "minimum": 0, "minister": 1, "minor": 0, "minority": 0,
    "minus": -1, "minute": 0, "miracle": 3, "mirror": 1, "miss": -1, "missile": -1, "mission": 1, "mistake": -1, "misunderstand": -1,
    "mix": 0, "mixture": 0, "mobile": 1, "mode": 0, "model": 1, "moderate": 1, "modern": 1, "modest": 1, "modify": 0, "moist": 0, "mold": 0,
    "mom": 2, "moment": 1, "monday": 0, "money": 1, "monitor": 1, "monkey": 1, "month": 0, "mood": 1, "moon": 1, "moral": 2, "more": 1,
    "morning": 1, "mortgage": 0, "most": 1, "mostly": 0, "mother": 2, "motion": 1, "motivate": 2, "motivation": 2, "motor": 1, "mount": 1,
    "mountain": 2, "mouse": 0, "mouth": 0, "move": 1, "movement": 1, "movie": 2, "much": 0, "mud": -1, "multiple": 0, "municipal": 1,
    "murder": -3, "muscle": 1, "museum": 2, "music": 2, "must": 0, "mutual": 1, "my": 0, "myself": 0, "mysterious": 1, "mystery": 1, "myth": 1,
    "naive": -1, "name": 1, "narrative": 1, "narrow": -1, "nation": 1, "national": 1, "native": 1, "natural": 2, "nature": 2, "naval": 1,
    "navy": 1, "near": 0, "nearby": 0, "nearly": 0, "neat": 2, "necessary": 1, "neck": 0, "need": 0, "negative": -2, "neglect": -2,
    "negotiate": 1, "neighbor": 1, "neighborhood": 1, "neither": 0, "nephew": 0, "nerve": 0, "nervous": -1, "nest": 0, "net": 0, "network": 1,
    "neutral": 0, "never": 0, "nevertheless": 0, "new": 2, "news": 1, "newspaper": 1, "next": 1, "nice": 2, "night": 0, "no": 0, "nobody": 0,
    "nod": 1, "noise": -1, "nomination": 1, "none": 0, "nonsense": -1, "noon": 0, "nor": 0, "norm": 0, "normal": 1, "north": 0, "nose": 0,
    "not": 0, "note": 1, "nothing": 0, "notice": 1, "notion": 1, "novel": 2, "novice": 0, "now": 0, "nuclear": 0, "number": 0, "nurse": 1,
    "nut": 0, "obey": 0, "object": 0, "objective": 1, "obligation": 0, "observe": 1, "observer": 1, "obtain": 1, "obvious": 1, "occasion": 1,
    "occasional": 1, "occupy": 0, "occur": 0, "ocean": 2, "odd": -1, "odds": 0, "of": 0, "off": 0, "offend": -2, "offense": -2, "offensive": -2,
    "offer": 2, "office": 1, "officer": 1, "official": 1, "offset": 0, "often": 0, "oh": 0, "oil": 0, "ok": 1, "okay": 1, "old": 0, "olive": 1,
    "omit": -1, "on": 0, "once": 0, "one": 0, "oneself": 0, "onion": 0, "online": 1, "only": 0, "onto": 0, "open": 2, "operate": 1, "operation": 1,
    "operator": 1, "opinion": 1, "opponent": -1, "opportunity": 2, "oppose": -1, "opposite": 0, "oppress": -2, "opt": 0, "optimal": 2, "optimist": 2,
    "optimistic": 2, "option": 1, "or": 0, "orange": 1, "order": 1, "ordinary": 0, "organ": 0, "organic": 2, "organization": 1, "organize": 1,
    "orient": 0, "origin": 1, "other": 0, "others": 0, "our": 0, "ourselves": 0, "out": 0, "outcome": 1, "outdoor": 1, "outer": 0, "output": 0,
    "outside": 0, "outstanding": 3, "over": 0, "overall": 1, "overcome": 2, "overlook": 0, "overnight": 0, "overseas": 0, "overtake": 1, "owe": 0,
    "own": 1, "owner": 1, "pace": 0, "pack": 0, "package": 1, "page": 0, "pain": -2, "painful": -2, "paint": 1, "painter": 1, "painting": 2,
    "pair": 0, "palace": 2, "pale": -1, "pan": 0, "panel": 1, "panic": -2, "paper": 1, "parade": 1, "parent": 2, "park": 1, "part": 0, "partial": 0,
    "participate": 1, "particular": 1, "partly": 0, "partner": 2, "partnership": 2, "party": 1, "pass": 1, "passage": 1, "passenger": 1, "passion": 2,
    "passive": -1, "past": 0, "path": 1, "patience": 2, "patient": 2, "pattern": 1, "pause": 0, "pay": 1, "payment": 1, "peace": 3, "peaceful": 3,
    "peak": 2, "pen": 0, "penalty": -2, "pencil": 0, "people": 1, "per": 0, "perceive": 1, "percent": 0, "perfect": 3, "perform": 1, "performance": 2,
    "perhaps": 0, "period": 0, "permanent": 1, "permit": 1, "person": 1, "personal": 1, "personality": 2, "personnel": 1, "perspective": 1,
    "persuade": 1, "pet": 1, "phenomenon": 1, "phone": 1, "photo": 1, "phrase": 0, "physical": 1, "piano": 1, "pick": 1, "picture": 1, "pie": 1,
    "piece": 0, "pig": 0, "pile": 0, "pilot": 1, "pin": 0, "pink": 1, "pioneer": 2, "pipe": 0, "pitch": 0, "pity": -1, "place": 1, "plain": 0,
    "plan": 1, "plane": 1, "planet": 2, "planning": 1, "plant": 1, "plastic": 0, "plate": 0, "platform": 1, "play": 2, "player": 1, "playground": 1,
    "pleasant": 2, "please": 2, "pleasure": 3, "plenty": 2, "plot": 1, "plug": 0, "plus": 1, "pocket": 0, "poem": 2, "poet": 2, "poetry": 2,
    "point": 1, "poison": -3, "pole": 0, "police": 1, "policy": 1, "polite": 2, "political": 1, "politician": 1, "politics": 1, "poll": 0,
    "pollution": -2, "pond": 0, "pool": 1, "poor": -2, "pop": 1, "popular": 2, "population": 1, "port": 1, "portion": 0, "portrait": 1, "pose": 0,
    "position": 1, "positive": 2, "possess": 1, "possibility": 1, "possible": 1, "post": 0, "postpone": -1, "pot": 0, "potato": 0, "potential": 2,
    "pound": 0, "pour": 0, "poverty": -2, "powder": 0, "power": 2, "powerful": 2, "practical": 1, "practice": 1, "praise": 3, "pray": 1, "precious": 2,
    "precise": 2, "predict": 1, "prefer": 1, "prejudice": -2, "preliminary": 0, "premium": 2, "prepare": 1, "present": 1, "preserve": 1, "president": 2,
    "press": 0, "pressure": -1, "pretend": 0, "pretty": 2, "prevail": 1, "prevent": 0, "previous": 0, "price": 0, "pride": 2, "priest": 1, "primary": 1,
    "prime": 2, "primitive": 0, "prince": 2, "princess": 2, "principal": 1, "principle": 1, "print": 0, "prior": 0, "priority": 1, "prison": -2,
    "prisoner": -2, "privacy": 1, "private": 1, "privilege": 2, "prize": 2, "probable": 1, "probe": 0, "problem": -1, "procedure": 1, "proceed": 1,
    "process": 1, "produce": 1, "product": 1, "production": 1, "profession": 1, "professional": 2, "professor": 2, "profile": 1, "profit": 2, "program": 1,
    "progress": 2, "project": 1, "promise": 2, "promote": 2, "prompt": 1, "proof": 1, "proper": 1, "property": 1, "proportion": 0, "proposal": 1,
    "propose": 1, "prospect": 1, "protect": 2, "protection": 2, "protest": -1, "proud": 2, "prove": 1, "provide": 1, "province": 1, "provision": 1,
    "psychology": 1, "pub": 1, "public": 1, "publish": 1, "pull": 0, "pump": 0, "punish": -2, "punishment": -2, "pupil": 0, "purchase": 1, "pure": 2,
    "purple": 1, "purpose": 1, "purse": 0, "pursue": 1, "push": 0, "put": 0, "puzzle": 0, "qualify": 1, "quality": 2, "quantity": 0, "quarter": 0,
    "queen": 2, "query": 0, "quest": 1, "question": 0, "queue": 0, "quick": 2, "quiet": 2, "quit": -1, "quite": 1, "quiz": 0, "quote": 0, "race": 1,
    "racial": 0, "radiation": 0, "radical": -1, "rage": -2, "rail": 0, "rain": 0, "raise": 1, "random": 0, "range": 0, "rank": 1, "rapid": 1, "rare": 1,
    "rat": 0, "rate": 1, "rather": 0, "raw": 0, "ray": 1, "rebel": -1, "recall": 1, "recent": 1, "recently": 1, "reception": 1, "recipe": 1,
    "recognition": 2, "recognize": 2, "recommend": 2, "record": 1, "recover": 2, "recovery": 2, "recruit": 1, "recycle": 1, "red": 0, "reduce": 0,
    "refer": 1, "reflect": 1, "reform": 1, "refresh": 1, "refuse": -1, "regard": 1, "regime": 0, "region": 1, "regret": -2, "regular": 1, "regulate": 1,
    "reject": -1, "relate": 1, "relation": 1, "relationship": 2, "relative": 1, "relax": 2, "release": 1, "relevant": 1, "relief": 2, "religion": 1,
    "religious": 1, "reluctant": -1, "rely": 1, "remain": 1, "remark": 1, "remarkable": 3, "remedy": 1, "remember": 1, "remind": 1, "remote": 0,
    "remove": 0, "renew": 1, "rent": 0, "repair": 1, "repeat": 0, "replace": 0, "reply": 1, "report": 1, "reporter": 1, "represent": 1,
    "representative": 1, "republic": 1, "reputation": 2, "request": 1, "require": 1, "rescue": 2, "research": 2, "resemble": 0, "reservation": 1,
    "reserve": 1, "residence": 1, "resident": 1, "resign": -1, "resist": 1, "resistance": 1, "resolution": 1, "resolve": 1, "resort": 1, "resource": 1,
    "respect": 2, "respond": 1, "response": 1, "responsibility": 2, "responsible": 2, "rest": 1, "restaurant": 1, "restore": 1, "restrict": -1,
    "result": 1, "retain": 1, "retire": 1, "return": 1, "reveal": 1, "revenge": -2, "revenue": 1, "reverse": 0, "review": 1, "revolution": 2, "reward": 2,
    "rhythm": 1, "rice": 0, "rich": 2, "ride": 1, "ridiculous": -2, "rifle": 0, "right": 2, "rigid": -1, "ring": 1, "riot": -2, "rise": 1, "risk": -1,
    "rival": -1, "river": 1, "road": 1, "robot": 1, "rock": 1, "rocket": 2, "rod": 0, "role": 1, "roll": 1, "romance": 2, "romantic": 2, "roof": 0,
    "room": 1, "root": 0, "rope": 0, "rose": 1, "rough": -1, "round": 0, "route": 1, "routine": 0, "row": 0, "royal": 2, "rub": 0, "rubber": 0, "rug": 0,
    "ruin": -2, "rule": 1, "ruler": 1, "rumor": -1, "run": 1, "rural": 1, "sacred": 2, "sacrifice": 0, "sad": -2, "sadness": -2, "safe": 2, "safety": 2,
    "sail": 1, "sailor": 1, "salad": 1, "salary": 1, "sale": 1, "salt": 0, "salute": 2, "same": 0, "sample": 0, "sanction": 0, "sand": 0, "sandwich": 1,
    "satellite": 1, "satisfaction": 2, "satisfy": 2, "sauce": 0, "save": 2, "say": 0, "scale": 0, "scan": 0, "scare": -2, "scatter": 0, "scene": 1,
    "scenery": 2, "scent": 1, "schedule": 1, "scheme": 0, "scholar": 2, "scholarship": 2, "school": 1, "science": 2, "scientific": 2, "scissors": 0,
    "scope": 0, "score": 1, "scratch": -1, "scream": -2, "screen": 0, "script": 1, "sea": 1, "seal": 1, "search": 1, "season": 1, "seat": 0, "second": 0,
    "secret": 1, "secretary": 1, "section": 0, "sector": 1, "secure": 2, "security": 2, "see": 0, "seed": 0, "seek": 1, "seem": 0, "segment": 0, "seize": 1,
    "seldom": 0, "select": 1, "sell": 1, "senate": 1, "senator": 1, "send": 1, "senior": 1, "sense": 1, "sensitive": 1, "sentence": 0, "separate": 0,
    "september": 0, "sequence": 0, "series": 1, "serious": 1, "servant": 1, "serve": 1, "service": 1, "session": 1, "set": 0, "settle": 1, "settlement": 1,
    "seven": 0, "several": 0, "severe": -2, "sex": 0, "shade": 0, "shadow": 0, "shake": -1, "shall": 0, "shallow": -1, "shame": -2, "shape": 0, "share": 1,
    "sharp": 0, "shave": 0, "she": 0, "sheep": 0, "sheet": 0, "shelf": 0, "shell": 0, "shelter": 1, "shift": 0, "shine": 2, "ship": 1, "shirt": 0, "shock": -2,
    "shoe": 0, "shoot": 0, "shop": 1, "shore": 1, "short": 0, "shortage": -1, "shortly": 0, "shorts": 0, "shot": 0, "should": 0, "shoulder": 0, "shout": 0,
    "show": 1, "shower": 1, "shut": -1, "shy": -1, "sick": -2, "side": 0, "sight": 1, "sign": 1, "signal": 1, "significance": 2, "significant": 2, "silence": 1,
    "silent": 1, "silk": 1, "silly": -1, "silver": 2, "similar": 0, "simple": 1, "simply": 1, "sin": -2, "since": 0, "sincere": 2, "sing": 2, "single": 0,
    "sink": -1, "sir": 1, "sister": 2, "sit": 0, "site": 1, "situation": 0, "six": 0, "size": 0, "skill": 2, "skin": 0, "skip": 0, "sky": 2, "slave": -2,
    "sleep": 1, "slice": 0, "slide": 0, "slope": 0, "slow": 0, "small": 0, "smart": 2, "smell": 0, "smile": 3, "smith": 0, "smoke": -1, "smooth": 2,
    "snap": 0, "snow": 1, "so": 0, "soap": 0, "soccer": 1, "social": 2, "society": 2, "sock": 0, "soft": 1, "software": 1, "soil": 0, "solar": 1, "soldier": 1,
    "sole": 0, "solely": 0, "solid": 1, "solution": 1, "solve": 1, "some": 0, "somebody": 0, "somehow": 0, "someone": 0, "something": 0, "sometime": 0,
    "sometimes": 0, "somewhat": 0, "somewhere": 0, "son": 1, "song": 2, "soon": 1, "sophisticated": 2, "sorry": -2, "sort": 0, "soul": 2, "sound": 1, "soup": 1,
    "source": 1, "south": 0, "space": 1, "spare": 0, "spark": 1, "speak": 1, "speaker": 1, "special": 2, "specialist": 2, "species": 1, "specific": 1,
    "specify": 1, "spectacle": 1, "spectrum": 1, "speech": 1, "speed": 1, "spell": 1, "spend": 0, "sphere": 1, "spider": 0, "spin": 0, "spirit": 2, "spit": -1,
    "split": 0, "spoke": 0, "sport": 2, "spot": 0, "spray": 0, "spread": 1, "spring": 2, "square": 0, "stability": 2, "stable": 2, "staff": 1, "stage": 1,
    "stain": -1, "stair": 0, "stake": 0, "stamp": 0, "stand": 1, "standard": 1, "star": 2, "stare": 0, "start": 1, "state": 1, "statement": 1, "station": 1,
    "statistic": 0, "statue": 1, "status": 1, "stay": 1, "steady": 2, "steal": -2, "steam": 0, "steel": 1, "steep": 0, "steer": 0, "stem": 0, "step": 1,
    "stick": 0, "stiff": -1, "still": 0, "stimulate": 1, "stir": 0, "stock": 1, "stomach": 0, "stone": 0, "stop": 0, "storage": 0, "store": 1, "storm": -1,
    "story": 2, "stove": 0, "straight": 1, "strain": -1, "strange": 0, "stranger": 0, "strategic": 2, "strategy": 2, "stream": 1, "street": 1, "strength": 2,
    "strengthen": 2, "stress": -1, "stretch": 1, "strict": -1, "strike": -1, "string": 0, "strip": 0, "stripe": 0, "stroke": 1, "strong": 2, "struck": 0,
    "structure": 1, "struggle": -1, "student": 1, "studio": 1, "study": 1, "such": 0, "sudden": 0, "suffer": -2, "sufficient": 1, "sugar": 1, "suggest": 1,
    "suggestion": 1, "suicide": -3, "suit": 1, "suitable": 1, "sum": 0, "summary": 1, "summer": 2, "sun": 2, "sunday": 0, "sunny": 2, "super": 2, "superior": 2,
    "supermarket": 1, "supper": 0, "supply": 1, "support": 2, "suppose": 0, "supreme": 2, "sure": 2, "surely": 2, "surface": 0, "surgeon": 2, "surgery": 1,
    "surprise": 1, "surrender": -1, "surround": 1, "survey": 1, "survive": 2, "suspect": 0, "suspend": -1, "suspicion": -1, "sustain": 1, "swallow": 0,
    "swear": -2, "sweat": 0, "sweep": 0, "sweet": 2, "swell": 1, "swim": 1, "swing": 1, "switch": 0, "sword": 0, "symbol": 1, "sympathy": 1, "symptom": -1,
    "syndrome": -1, "system": 1, "table": 0, "tablespoon": 0, "tackle": 1, "tactics": 1, "take": 1, "tale": 1, "talent": 2, "talk": 1, "tall": 0, "tank": 0,
    "tap": 0, "tape": 0, "target": 1, "task": 1, "taste": 1, "tax": 0, "taxi": 1, "tea": 1, "teach": 2, "teacher": 2, "teaching": 2, "team": 2, "tear": -1,
    "technical": 1, "technique": 1, "technology": 2, "tedious": -2, "teenager": 1, "teeth": 0, "telephone": 1, "television": 1, "tell": 1, "temperature": 0,
    "temporary": 0, "ten": 0, "tend": 1, "tender": 2, "tennis": 1, "tension": -1, "tent": 0, "term": 0, "terrible": -3, "territory": 1, "terror": -3,
    "terrorist": -3, "test": 1, "text": 0, "than": 0, "thank": 2, "thanks": 2, "that": 0, "the": 0, "their": 0, "theirs": 0, "them": 0, "themselves": 0,
    "then": 0, "theory": 1, "therapy": 1, "there": 0, "therefore": 0, "they": 0, "thick": 0, "thief": -2, "thin": 0, "thing": 0, "think": 0, "third": 0,
    "thirst": -1, "thirteen": 0, "thirty": 0, "this": 0, "thorough": 1, "those": 0, "though": 0, "thought": 0, "thousand": 0, "threat": -2, "threaten": -2,
    "three": 0, "thrill": 2, "thrive": 2, "throat": 0, "through": 0, "throughout": 0, "throw": 0, "thrust": 1, "thumb": 0, "thunder": 0, "thursday": 0,
    "thus": 0, "ticket": 0, "tide": 0, "tidy": 1, "tie": 0, "tiger": 1, "tight": 0, "till": 0, "time": 1, "tin": 0, "tiny": 0, "tip": 1, "tire": -1,
    "tired": -2, "title": 1, "to": 0, "tobacco": -1, "today": 1, "toe": 0, "together": 1, "toilet": 0, "tolerance": 2, "toll": -1, "tomato": 1, "tomorrow": 1,
    "ton": 0, "tone": 0, "tongue": 0, "tonight": 1, "too": 0, "tool": 1, "tooth": 0, "top": 1, "topic": 1, "torture": -3, "total": 1, "touch": 1, "tough": 0,
    "tour": 1, "tourist": 1, "toward": 0, "towards": 0, "towel": 0, "tower": 1, "town": 1, "toy": 1, "trace": 0, "track": 1, "trade": 1, "tradition": 1,
    "traffic": 0, "tragedy": -3, "trail": 1, "train": 1, "training": 1, "transfer": 1, "transform": 1, "transit": 0, "translate": 1, "transparent": 1,
    "transport": 1, "trap": -1, "travel": 2, "treat": 1, "treatment": 1, "treaty": 1, "tree": 1, "tremendous": 3, "trend": 1, "trial": 1, "triangle": 0,
    "tribe": 1, "trick": 0, "trigger": 0, "trim": 0, "trip": 1, "triumph": 3, "trouble": -2, "truck": 1, "true": 2, "trust": 2, "truth": 2, "try": 1,
    "tube": 0, "tuesday": 0, "tune": 1, "tunnel": 0, "turn": 1, "tv": 1, "twelve": 0, "twenty": 0, "twice": 0, "twin": 0, "twist": 0, "two": 0, "type": 0,
    "typical": 1, "ugly": -2, "ultimate": 2, "umbrella": 0, "unable": -2, "unaware": -1, "uncle": 1, "under": 0, "undergo": 0, "understand": 1, "undertake": 1,
    "unemployment": -2, "unfair": -2, "unfortunate": -2, "unhappy": -2, "uniform": 0, "union": 2, "unique": 2, "unit": 0, "unite": 1, "united": 2, "universal": 2,
    "universe": 2, "university": 2, "unknown": 0, "unless": 0, "unlike": 0, "unlikely": -1, "unrest": -2, "unsatisfactory": -2, "untidy": -1, "until": 0,
    "unusual": 1, "up": 1, "upon": 0, "upper": 1, "upset": -2, "upstairs": 0, "urban": 1, "urge": 1, "urgent": 1, "us": 0, "use": 1, "used": 0, "useful": 2,
    "user": 1, "usual": 1, "usually": 0, "vacation": 2, "vain": -1, "valley": 1, "valuable": 2, "value": 2, "van": 0, "variety": 1, "various": 1, "vary": 0,
    "vast": 2, "vegetable": 1, "vehicle": 1, "venture": 1, "version": 1, "very": 1, "veteran": 2, "via": 0, "vibrate": 0, "victim": -2, "victory": 3,
    "video": 2, "view": 1, "village": 1, "violate": -2, "violence": -3, "violent": -3, "virgin": 1, "virtual": 1, "virtue": 2, "virus": -2, "visible": 1,
    "vision": 2, "visit": 2, "visitor": 1, "visual": 1, "vital": 2, "vivid": 2, "vocabulary": 1, "voice": 1, "volume": 0, "vote": 1, "voyage": 2, "wage": 0,
    "wait": 0, "wake": 1, "walk": 1, "wall": 0, "wander": 0, "want": 0, "war": -2, "ward": 0, "warm": 2, "warn": -1, "wash": 1, "waste": -2, "watch": 1,
    "water": 1, "wave": 1, "way": 1, "we": 0, "weak": -1, "wealth": 2, "wear": 0, "weather": 0, "web": 1, "website": 1, "wedding": 2, "wednesday": 0,
    "weed": -1, "week": 0, "weekend": 1, "weekly": 0, "weigh": 0, "weight": 0, "welcome": 2, "welfare": 2, "well": 2, "west": 0, "wet": 0, "what": 0,
    "whatever": 0, "wheat": 0, "wheel": 0, "when": 0, "whenever": 0, "where": 0, "whereas": 0, "wherever": 0, "whether": 0, "which": 0, "while": 0,
    "whisper": 1, "white": 1, "who": 0, "whole": 1, "whom": 0, "whose": 0, "why": 0, "wide": 1, "wife": 1, "wild": 1, "will": 0, "willing": 2, "win": 3,
    "wind": 0, "window": 1, "wine": 1, "wing": 0, "winter": 0, "wipe": 0, "wire": 0, "wisdom": 2, "wise": 2, "wish": 1, "with": 0, "withdraw": -1, "within": 0,
    "without": 0, "withstand": 1, "witness": 1, "woman": 1, "wonder": 1, "wonderful": 3, "wood": 0, "wool": 0, "word": 0, "work": 1, "worker": 1, "workshop": 1,
    "world": 1, "worry": -2, "worse": -2, "worship": 1, "worst": -3, "worth": 2, "would": 0, "wound": -2, "wrap": 0, "write": 1, "writer": 1, "writing": 1,
    "wrong": -2, "yard": 0, "yeah": 1, "year": 0, "yell": -1, "yellow": 1, "yes": 2, "yesterday": 0, "yet": 0, "you": 0, "young": 1, "your": 0, "yours": 0,
    "yourself": 0, "youth": 1, "zero": 0, "zone": 0, "zoo": 1
};

let nodes = [];
let canvas, ctx;
let tooltip;
let mouseX = 0, mouseY = 0;

function initCanvas() {
    canvas = document.getElementById('void-canvas');
    ctx = canvas.getContext('2d');
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    canvas.addEventListener('mousemove', function(e) {
        var rect = canvas.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
    });
}

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

class Node {
    constructor(text, sentiment, reason) {
        this.text = text;
        this.sentiment = sentiment;
        this.reason = reason;
        this.radius = Math.random() * 4 + 2;
        this.glow = Math.random() * 10 + 5;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        this.x = Math.max(0, Math.min(canvas.width, this.x));
        this.y = Math.max(0, Math.min(canvas.height, this.y));
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'white';
        ctx.shadowColor = 'white';
        ctx.shadowBlur = this.glow;
        ctx.fill();
        ctx.shadowBlur = 0;
    }

    isMouseOver(mx, my) {
        var dx = mx - this.x;
        var dy = my - this.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        return dist < this.radius + this.glow;
    }
}

function analyzeSituation(situation) {
    nodes = [];
    var words = situation.toLowerCase()
        .replace(/[^\w\s]/g, '')
        .split(/\s+/)
        .filter(function(word) { return word.length > 0; });
    var wordCounts = {};
    words.forEach(function(word) {
        wordCounts[word] = (wordCounts[word] || 0) + 1;
    });
    Object.keys(wordCounts).forEach(function(word) {
        var score = afinnLexicon[word];
        if (score === undefined) return;
        var sentiment = score > 0 ? 'positive' : 'negative';
        var reason = '"' + word + '" has AFINN score ' + score + ' (' + sentiment + ')';
        var count = wordCounts[word];
        var nodeCount = Math.min(count * 10, 100);
        for (var i = 0; i < nodeCount; i++) {
            nodes.push(new Node(word, sentiment, reason));
        }
    });
    if (nodes.length === 0) {
        var defaultWords = ['neutral', 'unknown'];
        defaultWords.forEach(function(word) {
            nodes.push(new Node(word, 'neutral', 'No sentiment data available'));
        });
    }
    console.log('Generated ' + nodes.length + ' nodes');
}

function animate() {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    nodes.forEach(function(node) {
        node.update();
        node.draw();
    });
    var hoveredNode = null;
    for (var i = nodes.length - 1; i >= 0; i--) {
        if (nodes[i].isMouseOver(mouseX, mouseY)) {
            hoveredNode = nodes[i];
            break;
        }
    }
    if (hoveredNode) {
        tooltip.innerHTML = '<div class="sentiment ' + hoveredNode.sentiment + '">' + hoveredNode.sentiment.toUpperCase() + '</div><div class="reason">' + hoveredNode.reason + '</div>';
        tooltip.style.display = 'block';
    } else {
        tooltip.style.display = 'none';
    }
    requestAnimationFrame(animate);
}

document.getElementById('analyze-btn').addEventListener('click', function() {
    var input = document.getElementById('situation-input').value.trim();
    if (input) {
        analyzeSituation(input);
    }
});

document.getElementById('situation-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('analyze-btn').click();
    }
});

tooltip = document.getElementById('tooltip');
initCanvas();
analyzeSituation('happy good day');
animate();