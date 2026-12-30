
/* =====================================================
   AURAKIT — VISUAL STYLIST
   PART 3 : RECOMMENDATION ENGINE
   ===================================================== */


/* ================================
   1. GET HTML ELEMENTS
   ================================= */

const generateBtn =
    document.getElementById("generateBtn");

const resultPreview =
    document.getElementById("resultPreview");

const currentStep =
    document.getElementById("currentStep");

const progressPercent =
    document.getElementById("progressPercent");

const progressBar =
    document.getElementById("progressBar");

const matchScore =
    document.getElementById("matchScore");

const recommendedGlasses =
    document.getElementById("recommendedGlasses");

const recommendedHair =
    document.getElementById("recommendedHair");

const recommendedMakeup =
    document.getElementById("recommendedMakeup");

const recommendedOutfit =
    document.getElementById("recommendedOutfit");

const recommendationReason =
    document.getElementById("recommendationReason");


/* ================================
   2. FACE SHAPE DATA
   ================================= */

const FACE_SHAPE_LOOKUP = {

    Oval: {

        glasses: [
            "Wayfarer",
            "Browline",
            "Geometric",
            "Square",
            "Wrap",
            "Aviators",
            "Cat-eye"
        ],

        hair: [
            "Long Layered Hair",
            "Curtain Bangs",
            "Shoulder-length Lob",
            "Soft Waves",
            "See-through Bangs",
            "Side Part",
            "Long Bob (Lob)"
        ]

    },


    Round: {

        glasses: [
            "Aviators",
            "Wayfarer",
            "Geometric",
            "Wrap",
            "Square",
            "Browline",
            "Cat-eye"
        ],

        hair: [
            "High Ponytail",
            "Long Layered Hair",
            "Curtain Bangs",
            "Side Part",
            "Long Bob (Lob)",
            "Soft Waves",
            "Textured Shag"
        ]

    },


    Square: {

        glasses: [
            "Round",
            "Oval",
            "Aviators",
            "Cat-eye",
            "Browline",
            "Wayfarer",
            "Geometric"
        ],

        hair: [
            "Curtain Bangs",
            "Soft Layered Hair",
            "Side-parted Bob",
            "Long Soft Waves",
            "Textured Shag",
            "Chin-length Bob"
        ]

    },


    Heart: {

        glasses: [
            "Cat-eye",
            "Round",
            "Aviators",
            "Wayfarer",
            "Oval",
            "Browline"
        ],

        hair: [
            "Wavy Lob",
            "Chin-length Bob",
            "Side-swept Bangs",
            "Long Layers",
            "Curtain Bangs",
            "Soft Waves"
        ]

    },


    Diamond: {

        glasses: [
            "Oval",
            "Cat-eye",
            "Browline",
            "Wayfarer",
            "Round",
            "Aviators"
        ],

        hair: [
            "Side Bangs",
            "Chin-length Bob",
            "Deep Side Part",
            "Shag Cut",
            "Textured Layers",
            "Side-parted Bob"
        ]

    },


    Rectangle: {

        glasses: [
            "Over-sized Round",
            "Oval",
            "Wayfarer",
            "Browline",
            "Cat-eye",
            "Round"
        ],

        hair: [
            "Shoulder-length Waves",
            "Curtain Bangs with Waves",
            "Layered Bob",
            "Full Fringe",
            "Soft Side-part",
            "Soft Layered Hair"
        ]

    }

};


/* ================================
   3. MAKEUP DATA
   ================================= */

const MAKEUP_LOOKS = {

    Fair: [
        "Soft Pink Korean Look",
        "Pink Douyin Look",
        "Clean Girl Makeup",
        "Glass Skin Look",
        "Peach Blush Look"
    ],

    Medium: [
        "Peach Nude Glam",
        "Caramel Soft Look",
        "Rose Makeup",
        "Golden Glow",
        "Nude Lip Glam"
    ],

    Tan: [
        "Golden Bronze Glam",
        "Terracotta Makeup",
        "Caramel Nude",
        "Rose Glam Look",
        "Cinnamon Soft Glam"
    ],

    Brown: [
        "Chocolate Glam",
        "Bronze Glow",
        "Burgundy Glam Look",
        "Deep Rose Makeup",
        "Rich Nude Look"
    ],

    "Deep/Dark": [
        "Golden Highlight Glam",
        "Wine Glam",
        "Chocolate Makeup",
        "Berry Glam",
        "Cocoa Matte"
    ]

};


/* ================================
   4. OUTFIT DATA
   ================================= */

const OUTFIT_LOOKS = {

    Slim: {

        "<158 cm": [ 
            "Barbiecore Style",
                "Y2K Aesthetic",
                  "Korean Feminine",
                "Clean Girl Casual",
            "Coquette Style",
            "Cute Casual"
        ],

        "155–168 cm": [
            "Clean Girl Casual",
            "Formal Style",
            "Cafe Date Look",
            "Preppy Style"
        ],

        "160–168 cm": [
            "Old Money Style",
            "Romantic Style",
            "Barbiecore Style",
            "Dark Feminine"
        ],

        "~173 cm": [
            "Boho Style",
            "Elegant Style",
            "Dark Feminine",
            "Formal Style"
        ]

    },


    Fit: {

        "<158 cm": [
             "Cute Casual",
            "Barbiecore Style",
            "Korean Feminine",
            "Y2K Aesthetic",
            "Cafe Date Look",
            
        ],

        "155–168 cm": [
            "Preppy Style",
            "Elegant Style",
            "Clean Girl Casual",
            "Old Money Style",
            
        ],

        "160–168 cm": [
             "Formal Style",
             "Elegant Style",
            "Dark Feminine",
            "Barbiecore Style",
              "Romantic Style"
           
        ],

        "~173 cm": [
            "Formal Style",
             "Boho Style",
            "Elegant Style",
            "Dark Feminine"
        ]

    },


    Chubby: {

        "<158 cm": [
            "Preppy Style",
            "Clean Girl Casual",
            "Cafe Date Look",
             "Old Money Style",
             "Cute Casual",
             "Korean Feminine",
            
        ],

        "155–168 cm": [
            "Business Style",
            "Clean Girl Casual",
            "Romantic Style",
            "Preppy Style"
        ],

        "160–168 cm": [
            "Dark Feminine",
            "Old Money Style",
            "Romantic Style",
        ],

        "~173 cm": [
            "Korean Feminine",
            "Formal Style",
            "Old Money Style",
            "Boho Style",
            "Elegant Style"
        ]

    },


    Curvy: {

        "<158 cm": [
        "Boho Style",
            "Korean Feminine",
            "Cute Casual",
            "Cafe Date Look",
             "Y2K Aesthetic",
            "Barbiecore Style"
        ],

        "155–168 cm": [
            "Elegant Style",
             "Clean Girl Casual",
            "Romantic Style",
            "Dark Feminine"
        ],

        "160–168 cm": [
            "Barbiecore Style",
            "Romantic Style",
            "Dark Feminine"
        ],

        "~173 cm": [
            "Dark Feminine",
            "Romantic Style",
            "Formal Style"
        ]

    }

};


/* ================================
   5. OCCASION PREFERENCE
   ================================= */

const OCCASION_PREFERENCE = {

    University: {
        outfits: [
               "Barbiecore Style",
            "Clean Girl Casual",
            "Preppy Style",
            "Cute Casual",
            "Coquette Style",
         "Boho Style",
            "Elegant Style",
            "Old Money Style",
            "Korean Feminine"
        ]
    },

    Cafe: {
        outfits: [
             "Old Money Style",
            "Y2K Aesthetic",
            "Boho Style",
            "Cafe Date Look",
            "Barbiecore Style",
            "Korean Feminine",
            "Formal Style",
            "Old Money Style",
            "Cute Casual",
             "Romantic Style",
            "Soft Girl Look"
        ]
    },

    Date: {
        outfits: [
              "Business Style",
            "Romantic Style",
            "Cafe Date Look",
            "Coquette Style",
            "Cute Casual",
            "Dark Feminine",
            "Korean Feminine",
            "Clean Girl Casual"
        ]
    },

    Work: {
        outfits: [
             "Barbiecore Style",
            "Business Casual",
            "Old Money Style",
              "Dark Feminine",
            "Elegant Style",
              "Y2K Aesthetic",
    "Cute Casual",
            "Preppy Style"
        ]
    },

    Party: {
        outfits: [ "Cute Casual",
            "Barbiecore Style",
          "Clean Girl Casual",
            "Dark Feminine",
             "Romantic Style",
             "Korean Feminine",
              "Coquette Style"
        ]
    },

    Wedding: {
        outfits: [
            "Formal Style",
            "Elegant Style",
             "Clean Girl Casual",
             "Korean Feminine",
            "Romantic Style"
        ]
    },

    Photoshoot: {
        outfits: [
            "Y2K Aesthetic",
            "Boho Style",
            "Barbiecore Style",
            "Dark Feminine",
            "Romantic Style",
             "Preppy Style"
        ]
    }

};


/* ================================
   6. GET RECOMMENDATION
   ================================= */

function generateRecommendation() {

    const faceShape =
        document.getElementById("faceShape").value;

    const skinTone =
        document.getElementById("skinTone").value;

    const bodyShape =
        document.getElementById("bodyShape").value;

    const heightRange =
        document.getElementById("heightRange").value;

    const occasion =
        document.getElementById("occasion").value;


    /* ---------- FACE ---------- */

    const faceData =
        FACE_SHAPE_LOOKUP[faceShape]
        || FACE_SHAPE_LOOKUP.Oval;


    const glasses =
        faceData.glasses[0];

    const hair =
        faceData.hair[0];


    /* ---------- MAKEUP ---------- */

    const makeupList =
        MAKEUP_LOOKS[skinTone]
        || MAKEUP_LOOKS.Medium;

    const makeup =
        makeupList[0];


    /* ---------- OUTFIT ---------- */

    const bodyData =
        OUTFIT_LOOKS[bodyShape]
        || OUTFIT_LOOKS.Fit;

    const heightData =
        bodyData[heightRange]
        || bodyData["155–168 cm"];

    let outfit =
        heightData[0];


    /* ==============================
       OCCASION SMART MATCH
       ============================== */

    const occasionData =
        OCCASION_PREFERENCE[occasion];

    if (occasionData) {

        const preferred =
            occasionData.outfits;

        const matchingOutfit =
            heightData.find(item =>
                preferred.includes(item)
            );

        if (matchingOutfit) {
            outfit = matchingOutfit;
        }
    }


    /* ==============================
       MATCH SCORE
       ============================== */

    let score = 84;


    // Face compatibility
    if (
        faceShape === "Oval" ||
        faceShape === "Heart"
    ) {
        score += 3;
    }


    // Skin tone + makeup
    if (
        skinTone === "Medium" ||
        skinTone === "Tan"
    ) {
        score += 2;
    }


    // Body compatibility
    if (
        bodyShape === "Curvy" ||
        bodyShape === "Fit"
    ) {
        score += 2;
    }


    // Occasion matching
    if (
        occasionData &&
        occasionData.outfits.includes(outfit)
    ) {
        score += 4;
    }


    // Keep score between 85 and 98
    score = Math.max(85, Math.min(score, 98));


    /* ==============================
       UPDATE RESULT
       ============================== */

    recommendedGlasses.textContent =
        glasses;

    recommendedHair.textContent =
        hair;

    recommendedMakeup.textContent =
        makeup;

    recommendedOutfit.textContent =
        outfit;

    matchScore.textContent =
        score + "%";


    /* ==============================
       WHY THIS LOOK?
       ============================== */

    recommendationReason.textContent =
        createReason(
            faceShape,
            skinTone,
            bodyShape,
            heightRange,
            occasion,
            outfit,
            hair,
            makeup
        );


    /* ==============================
       SHOW RESULT
       ============================== */

    resultPreview.classList.remove("hidden");


    /* ==============================
       UPDATE PROGRESS
       ============================== */

    currentStep.textContent = "5";

    progressPercent.textContent = "100%";

    progressBar.style.width = "100%";


    /* ==============================
       SCROLL TO RESULT
       ============================== */

    setTimeout(() => {

        resultPreview.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 200);


    /* ==============================
       SAVE CURRENT LOOK
       ============================== */

    saveCurrentLook({

        faceShape,
        skinTone,
        bodyShape,
        heightRange,
        occasion,

        glasses,
        hair,
        makeup,
        outfit,

        score

    });
addToHistory();
}


/* ================================
   7. CREATE EXPLANATION
   ================================= */

function createReason(
    faceShape,
    skinTone,
    bodyShape,
    heightRange,
    occasion,
    outfit,
    hair,
    makeup
) {

    let reason = "";


    reason +=
        `Your ${faceShape.toLowerCase()} face shape `
        + `works well with ${hair.toLowerCase()} `
        + `because it helps create a balanced silhouette. `;


    reason +=
        `For your ${skinTone.toLowerCase()} skin tone, `
        + `${makeup.toLowerCase()} gives the look a `
        + `natural and harmonious finish. `;


    reason +=
        `The ${outfit.toLowerCase()} outfit was selected `
        + `to complement your ${bodyShape.toLowerCase()} `
        + `body shape and ${heightRange} height range. `;


    reason +=
        `Since you're dressing for ${occasion.toLowerCase()}, `
        + `the overall combination is designed to feel `
        + `appropriate while still matching your personal style.`;


    return reason;
}


/* ================================
   8. IMAGE HELPER
   ================================= */

function getImage(category, itemName) {

    if (category === "glasses") {

        const images = {

            "Wayfarer": "wayfarer.jpg",
            "Browline": "browline.jpg",
            "Geometric": "geometric.jpg",
            "Square": "square.jpg",
            "Wrap": "wrap.jpg",
            "Aviators": "aviator.jpg",
            "Cat-eye": "cat eye.jpg",
            "Round": "round.jpg",
            "Oval": "oval.jpg",
            "Over-sized Round": "over-sized round.jpg"

        };

        return images[itemName] || "glasses.jpg";
    }


    if (category === "hair") {

        const name =
            itemName.toLowerCase();

        if (name.includes("long layered"))
            return "longlayer.jpg";

        if (name.includes("curtain bangs"))
            return "curtainbangs.jpg";

        if (name.includes("shoulder-length lob"))
            return "shoulder-lengthlob.jpg";

        if (name.includes("soft waves"))
            return "softwave.jpg";

        if (name.includes("see-through bangs"))
            return "see-through.jpg";

        if (name.includes("side part"))
            return "sidepart.jpg";

        if (name.includes("long bob") || name.includes("lob"))
            return "lob.jpg";

        if (name.includes("high ponytail"))
            return "hightponytail.jpg";

        return "hair.jpg";
    }


    if (category === "makeup") {

        const name =
            itemName.toLowerCase();

        if (name.includes("korean"))
            return "korean1.jpg";

        if (name.includes("douyin"))
            return "douyin.jpg";

        if (name.includes("peach"))
            return "peach.jpg";

        if (name.includes("rose"))
            return "rose.jpg";

        if (name.includes("coral"))
            return "coral.jpg";

        if (name.includes("bronze"))
            return "bronze.jpg";

        if (name.includes("burgundy"))
            return "burgundy.jpg";

        if (name.includes("wine"))
            return "wine.jpg";

        if (name.includes("chocolate"))
            return "chocolate.jpg";

        if (name.includes("cocoa"))
            return "cocoa.jpg";

        return "makeup.jpg";
    }


    if (category === "outfit") {

        const name =
            itemName.toLowerCase();

        if (name.includes("korean"))
            return "Korean.jpg";

        if (name.includes("y2k"))
            return "Y2k.jpg";

        if (name.includes("coquette"))
            return "Coquette.jpg";

        if (name.includes("clean girl"))
            return "clean girl.jpg";

        if (name.includes("soft girl"))
            return "soft girl.jpg";

        if (name.includes("barbie"))
            return "Barbie.jpg";

        if (name.includes("cute casual"))
            return "cute.jpg";

        if (name.includes("cafe date"))
            return "cafe date.jpg";

        if (name.includes("preppy"))
            return "preppy.jpg";

        if (name.includes("dark feminine"))
            return "dark Feminine.jpg";

        if (name.includes("old money"))
            return "old money.jpg";

        if (name.includes("romantic"))
            return "romatic.jpg";

        if (name.includes("elegant"))
            return "elegant.jpg";

        if (name.includes("boho"))
            return "boho.jpg";

        if (name.includes("coastal"))
            return "coastal.jpg";

        if (name.includes("business"))
            return "business.jpg";

        if (name.includes("formal"))
            return "formal.jpg";

        return "Y2k2.jpg";
    }


    return "cardigan.jpg";
}


/* ================================
   9. UPDATE RESULT IMAGES
   ================================= */

function updateResultImages(
    glasses,
    hair,
    makeup,
    outfit
) {

    const images =
        document.querySelectorAll(".look-item img");


    if (images.length >= 4) {

        images[0].src =
            getImage("glasses", glasses);

        images[1].src =
            getImage("hair", hair);

        images[2].src =
            getImage("makeup", makeup);

        images[3].src =
            getImage("outfit", outfit);

    }

}


/* ================================
   10. SAVE LOOK
   ================================= */

function saveCurrentLook(data) {

    localStorage.setItem(
        "aurakitLastLook",
        JSON.stringify(data)
    );

}


/* ================================
   12. INITIAL PROGRESS
   ================================= */

progressBar.style.width = "20%";

currentStep.textContent = "1";

progressPercent.textContent = "20%";


/* ================================
   13. LOAD LAST LOOK
   ================================= */

window.addEventListener(
    "load",
    function () {

        const saved =
            localStorage.getItem(
                "aurakitLastLook"
            );


        if (!saved) return;


        try {

            const data =
                JSON.parse(saved);

            console.log(
                "Last Aurakit look:",
                data
            );

        } catch (error) {

            console.log(
                "Unable to load saved look."
            );

        }

    }
);

/* =====================================================
   PART 4 — SMART STYLE FEATURES
   ===================================================== */


/* ================================
   1. EXTRA HTML ELEMENTS
   ================================= */

const scoreCircle =
    document.getElementById("scoreCircle");

const faceScore =
    document.getElementById("faceScore");

const skinScore =
    document.getElementById("skinScore");

const bodyScore =
    document.getElementById("bodyScore");

const occasionScore =
    document.getElementById("occasionScore");

const faceScoreBar =
    document.getElementById("faceScoreBar");

const skinScoreBar =
    document.getElementById("skinScoreBar");

const bodyScoreBar =
    document.getElementById("bodyScoreBar");

const occasionScoreBar =
    document.getElementById("occasionScoreBar");

const stylePersonality =
    document.getElementById("stylePersonality");

const personalityDescription =
    document.getElementById(
        "personalityDescription"
    );

const colorPalette =
    document.getElementById("colorPalette");

const saveLookBtn =
    document.getElementById("saveLookBtn");

const editLookBtn =
    document.getElementById("editLookBtn");

const newLookBtn =
    document.getElementById("newLookBtn");


/* ================================
   2. PERSONAL COLOR PALETTE
   ================================= */

const COLOR_PALETTES = {

    Fair: [
        ["Dusty Rose", "#C98D9C"],
        ["Soft Pink", "#E8B7C1"],
        ["Cream", "#F5E8D3"],
        ["Peach", "#E9A17E"],
        ["Mauve", "#A96C7B"],
        ["Soft Burgundy", "#7E3044"]
    ],

    Medium: [
        ["Warm Beige", "#D4B08A"],
        ["Caramel", "#B9794B"],
        ["Terracotta", "#B95F45"],
        ["Rose Brown", "#A45C63"],
        ["Olive", "#77734A"],
        ["Cream", "#F1E4CF"]
    ],

    Tan: [
        ["Terracotta", "#B85F43"],
        ["Cinnamon", "#9A5B3C"],
        ["Warm Gold", "#C39343"],
        ["Coral", "#D66F62"],
        ["Olive", "#707044"],
        ["Chocolate", "#68402F"]
    ],

    Brown: [
        ["Chocolate", "#633D32"],
        ["Burgundy", "#762D40"],
        ["Burnt Peach", "#C36D55"],
        ["Golden", "#B88A42"],
        ["Deep Rose", "#914D60"],
        ["Cream", "#E9D9C0"]
    ],

    "Deep/Dark": [
        ["Wine", "#6E263D"],
        ["Plum", "#62304F"],
        ["Rich Gold", "#B58A38"],
        ["Cocoa", "#59392F"],
        ["Berry", "#8A3458"],
        ["Warm Cream", "#E6D3B5"]
    ]

};


/* ================================
   3. RENDER COLOR PALETTE
   ================================= */

function renderColorPalette(skinTone) {

    if (!colorPalette) return;


    const colors =
        COLOR_PALETTES[skinTone]
        || COLOR_PALETTES.Medium;


    colorPalette.innerHTML = "";


    colors.forEach(color => {

        const name =
            color[0];

        const hex =
            color[1];


        const card =
            document.createElement("div");

        card.className =
            "color-card";


        card.innerHTML = `

            <div
                class="color-swatch"
                style="background:${hex}"
            ></div>

            <span class="color-name">
                ${name}
            </span>

        `;


        card.title =
            `${name} — ${hex}`;


        colorPalette.appendChild(card);

    });

}


/* ================================
   4. STYLE PERSONALITY
   ================================= */

function calculatePersonality(
    bodyShape,
    occasion,
    outfit
) {

    let personality =
        "Soft Elegant";

    let description =
        "A balanced style that combines feminine details with effortless elegance.";


    if (
        occasion === "Party" ||
        outfit.includes("Y2K") ||
        outfit.includes("Barbie")
    ) {

        personality =
            "Bold & Playful";

        description =
            "A confident style with playful energy, expressive details and a fun modern attitude.";

    }


    else if (
        occasion === "Work" ||
        outfit.includes("Business") ||
        outfit.includes("Old Money")
    ) {

        personality =
            "Classic & Refined";

        description =
            "A polished and sophisticated style focused on timeless pieces and elegant proportions.";

    }


    else if (
        occasion === "Date" ||
        outfit.includes("Romantic") ||
        outfit.includes("Coquette")
    ) {

        personality =
            "Romantic & Feminine";

        description =
            "A soft and feminine style with romantic details designed to create an elegant impression.";

    }


    else if (
        occasion === "University" ||
        occasion === "Cafe"
    ) {

        personality =
            "Effortless & Cute";

        description =
            "A relaxed style that keeps you comfortable while adding youthful and stylish details.";

    }


    if (bodyShape === "Fit") {

        if (occasion === "Work") {

            personality =
                "Modern & Polished";

            description =
                "A structured and confident style that combines clean silhouettes with sophisticated details.";

        }

    }


    stylePersonality.textContent =
        personality;

    personalityDescription.textContent =
        description;

}


/* ================================
   5. INDIVIDUAL SCORES
   ================================= */

function calculateDetailedScores(
    faceShape,
    skinTone,
    bodyShape,
    occasion,
    outfit
) {

    let face = 90;

    let skin = 89;

    let body = 90;

    let occasionMatch = 88;


    /* FACE */

    if (faceShape === "Oval")
        face = 96;

    else if (faceShape === "Heart")
        face = 94;

    else if (faceShape === "Diamond")
        face = 93;

    else if (faceShape === "Round")
        face = 91;


    /* SKIN */

    if (skinTone === "Medium")
        skin = 94;

    else if (skinTone === "Tan")
        skin = 95;

    else if (skinTone === "Brown")
        skin = 94;

    else if (skinTone === "Deep/Dark")
        skin = 96;

    else
        skin = 92;


    /* BODY */

    if (bodyShape === "Curvy")
        body = 95;

    else if (bodyShape === "Fit")
        body = 94;

    else if (bodyShape === "Slim")
        body = 92;

    else
        body = 90;


    /* OCCASION */

    if (
        OCCASION_PREFERENCE[occasion] &&
        OCCASION_PREFERENCE[occasion]
            .outfits
            .includes(outfit)
    ) {

        occasionMatch = 97;

    }

    else {

        occasionMatch = 88;

    }


    return {
        face,
        skin,
        body,
        occasion: occasionMatch
    };

}


/* ================================
   6. DISPLAY DETAILED SCORES
   ================================= */

function displayDetailedScores(scores) {

    faceScore.textContent =
        scores.face + "%";

    skinScore.textContent =
        scores.skin + "%";

    bodyScore.textContent =
        scores.body + "%";

    occasionScore.textContent =
        scores.occasion + "%";


    setTimeout(() => {

        faceScoreBar.style.width =
            scores.face + "%";

        skinScoreBar.style.width =
            scores.skin + "%";

        bodyScoreBar.style.width =
            scores.body + "%";

        occasionScoreBar.style.width =
            scores.occasion + "%";

    }, 150);

}


/* ================================
   7. UPDATE SCORE CIRCLE
   ================================= */

function updateScoreCircle(score) {

    scoreCircle.style.background =
        `conic-gradient(
            var(--primary) ${score}%,
            #f0dfe3 0
        )`;


    scoreCircle.classList.remove(
        "animate"
    );


    void scoreCircle.offsetWidth;


    scoreCircle.classList.add(
        "animate"
    );

}


/* ================================
   UNIFIED GENERATE HANDLER
   ================================= */

generateBtn.addEventListener(
    "click",
    function () {

        generateRecommendation();

        const glasses =
            recommendedGlasses.textContent;

        const hair =
            recommendedHair.textContent;

        const makeup =
            recommendedMakeup.textContent;

        const outfit =
            recommendedOutfit.textContent;

        updateResultImages(
            glasses,
            hair,
            makeup,
            outfit
        );
        updateTopThreeRecommendations(document.getElementById("faceShape").value, document.getElementById("bodyShape").value, document.getElementById("heightRange").value, document.getElementById("occasion").value, outfit, hair, glasses);

        const faceShape =
            document.getElementById("faceShape").value;

        const skinTone =
            document.getElementById("skinTone").value;

        const bodyShape =
            document.getElementById("bodyShape").value;

        const occasion =
            document.getElementById("occasion").value;

        const scores =
            calculateDetailedScores(
                faceShape,
                skinTone,
                bodyShape,
                occasion,
                outfit
            );

        const finalScore =
            Math.round(
                (
                    scores.face +
                    scores.skin +
                    scores.body +
                    scores.occasion
                ) / 4
            );

        matchScore.textContent =
            finalScore + "%";

        updateScoreCircle(
            finalScore
        );

        displayDetailedScores(
            scores
        );

        calculatePersonality(
            bodyShape,
            occasion,
            outfit
        );

        renderColorPalette(
            skinTone
        );

        if (
            typeof renderPaletteDashboard ===
            "function"
        ) {
            renderPaletteDashboard();
        }

        updateStyleProfileIfReady();

        updateFavoriteButton(false);

    }
);


/* ================================
   9. EDIT PROFILE
   ================================= */

if (editLookBtn) {

    editLookBtn.addEventListener(
        "click",
        function () {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}


/* ================================
   10. CREATE NEW LOOK
   ================================= */

if (newLookBtn) {

    newLookBtn.addEventListener(
        "click",
        function () {

            resultPreview.classList.add(
                "hidden"
            );


            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });


            saveLookBtn.classList.remove(
                "saved"
            );


            saveLookBtn.innerHTML = `
                <i class="fa-regular fa-heart"></i>
                Save Look
            `;

        }
    );

}


/* =====================================================
   PART 5 — FAVORITES / LOOKS / HISTORY
   ===================================================== */


/* ================================
   STORAGE KEYS
   ================================= */

const FAVORITES_KEY =
    "aurakitFavorites";

const HISTORY_KEY =
    "aurakitHistory";


/* ================================
   GET STORAGE
   ================================= */

function getFavorites() {

    try {

        return JSON.parse(
            localStorage.getItem(FAVORITES_KEY)
        ) || [];

    } catch (error) {

        return [];

    }

}


function getHistory() {

    try {

        return JSON.parse(
            localStorage.getItem(HISTORY_KEY)
        ) || [];

    } catch (error) {

        return [];

    }

}


/* ================================
   SAVE STORAGE
   ================================= */

function saveFavorites(data) {

    localStorage.setItem(
        FAVORITES_KEY,
        JSON.stringify(data)
    );

}


function saveHistory(data) {

    localStorage.setItem(
        HISTORY_KEY,
        JSON.stringify(data)
    );

}


/* ================================
   CREATE LOOK OBJECT
   ================================= */

function getCurrentLookData() {

    return {

        id:
            Date.now(),

        faceShape:
            document.getElementById(
                "faceShape"
            ).value,

        skinTone:
            document.getElementById(
                "skinTone"
            ).value,

        bodyShape:
            document.getElementById(
                "bodyShape"
            ).value,

        heightRange:
            document.getElementById(
                "heightRange"
            ).value,

        occasion:
            document.getElementById(
                "occasion"
            ).value,

        glasses:
            recommendedGlasses.textContent,

        hair:
            recommendedHair.textContent,

        makeup:
            recommendedMakeup.textContent,

        outfit:
            recommendedOutfit.textContent,

        score:
            matchScore.textContent,

        createdAt:
            new Date().toLocaleString()

    };

}


/* ================================
   ADD TO FAVORITES
   ================================= */

function addToFavorites() {

    const look =
        getCurrentLookData();


    const favorites =
        getFavorites();


    /*
       Prevent exact duplicate
    */

    const alreadySaved =
        favorites.some(item =>

            item.glasses === look.glasses &&
            item.hair === look.hair &&
            item.makeup === look.makeup &&
            item.outfit === look.outfit

        );


    if (alreadySaved) {

        return;

    }


    favorites.unshift(
        look
    );


    saveFavorites(
        favorites
    );


    renderFavorites();


    updateFavoriteButton(
        true
    );

}


/* ================================
   ADD TO HISTORY
   ================================= */

function addToHistory() {

    const look =
        getCurrentLookData();


    const history =
        getHistory();


    history.unshift(
        look
    );


    /*
       Keep only latest 20
    */

    const limitedHistory =
        history.slice(0, 20);


    saveHistory(
        limitedHistory
    );


    renderHistory();

}


/* ================================
   IMAGE SELECTION
   ================================= */

function getBestLookImage(
    outfit,
    hair,
    makeup,
    glasses
) {

    /*
       Outfit image is the main image
       for dashboard cards.
    */

    const outfitImage =
        getImage(
            "outfit",
            outfit
        );


    if (outfitImage) {

        return outfitImage;

    }


    return "Y2k2.jpg";

}


/* ================================
   RENDER FAVORITES
   ================================= */

function renderFavorites() {

    const grid =
        document.getElementById(
            "favoritesGrid"
        );


    const count =
        document.getElementById(
            "favoriteCount"
        );


    if (!grid) return;


    const favorites =
        getFavorites();


    count.textContent =
        `${favorites.length} ${
            favorites.length === 1
                ? "Look"
                : "Looks"
        }`;


    if (favorites.length === 0) {

        grid.innerHTML = `

            <div class="empty-state">

                <div class="empty-state-icon">
                    ❤️
                </div>

                <h3>
                    No saved looks yet
                </h3>

                <p>
                    Generate a style you love
                    and tap "Save Look".
                </p>

            </div>

        `;

        return;

    }


    grid.innerHTML = "";


    favorites.forEach(
        (look, index) => {

            const card =
                document.createElement("div");


            card.className =
                "saved-card";


            const image =
                getBestLookImage(
                    look.outfit,
                    look.hair,
                    look.makeup,
                    look.glasses
                );


            card.innerHTML = `

                <img
                    class="saved-card-image"
                    src="${image}"
                    alt="${look.outfit}"
                >

                <div class="saved-card-body">

                    <div class="saved-card-title">
                        ${look.outfit}
                    </div>

                    <div class="saved-card-meta">

                        💇 ${look.hair}<br>

                        💄 ${look.makeup}<br>

                        👓 ${look.glasses}<br>

                        🎯 ${look.occasion}

                    </div>

                    <div class="saved-card-footer">

                        <span class="saved-score">
                            ${look.score} Match
                        </span>

                        <button
                            class="delete-look"
                            data-index="${index}"
                            title="Remove"
                        >
                            <i class="fa-solid fa-trash"></i>
                        </button>

                    </div>

                </div>

            `;


            grid.appendChild(
                card
            );

        }
    );


    /*
       Delete buttons
    */

    grid
        .querySelectorAll(".delete-look")
        .forEach(button => {

            button.addEventListener(
                "click",
                function () {

                    const index =
                        Number(
                            this.dataset.index
                        );


                    removeFavorite(
                        index
                    );

                }
            );

        });

}


/* ================================
   REMOVE FAVORITE
   ================================= */

function removeFavorite(index) {

    const favorites =
        getFavorites();


    favorites.splice(
        index,
        1
    );


    saveFavorites(
        favorites
    );


    renderFavorites();

}


/* ================================
   RENDER HISTORY
   ================================= */

function renderHistory() {

    const list =
        document.getElementById(
            "historyList"
        );


    if (!list) return;


    const history =
        getHistory();


    if (history.length === 0) {

        list.innerHTML = `

            <div class="empty-state">

                <div class="empty-state-icon">
                    🕘
                </div>

                <h3>
                    No history yet
                </h3>

                <p>
                    Your generated styles
                    will appear here.
                </p>

            </div>

        `;

        return;

    }


    list.innerHTML = "";


    history.forEach(
        look => {

            const row =
                document.createElement("div");


            row.className =
                "history-row";


            row.innerHTML = `

                <div class="history-info">

                    <div class="history-icon">
                        <i class="fa-solid fa-wand-magic-sparkles"></i>
                    </div>

                    <div>

                        <div class="history-title">
                            ${look.outfit}
                        </div>

                        <div class="history-details">
                            ${look.faceShape}
                            ·
                            ${look.skinTone}
                            ·
                            ${look.bodyShape}
                            ·
                            ${look.occasion}
                        </div>

                    </div>

                </div>


                <div class="history-score">
                    ${look.score}
                </div>

            `;


            list.appendChild(
                row
            );

        }
    );

}


/* ================================
   SAVE LOOK BUTTON
   ================================= */

if (saveLookBtn) {

    saveLookBtn.addEventListener(
        "click",
        function () {

            addToFavorites();

        }
    );

}


/* ================================
   FAVORITE BUTTON STATE
   ================================= */

function updateFavoriteButton(
    saved = false
) {

    if (!saveLookBtn)
        return;


    if (saved) {

        saveLookBtn.classList.add(
            "saved"
        );


        saveLookBtn.innerHTML = `

            <i class="fa-solid fa-heart"></i>
            Saved

        `;

    } else {

        saveLookBtn.classList.remove(
            "saved"
        );


        saveLookBtn.innerHTML = `

            <i class="fa-regular fa-heart"></i>
            Save Look

        `;

    }

}


/* ================================
   DASHBOARD NAVIGATION
   ================================= */

const navItems =
    document.querySelectorAll(
        ".nav-item"
    );


const dashboardSections = {

    favorites:
        document.getElementById(
            "favoritesSection"
        ),

    looks:
        document.getElementById(
            "looksSection"
        ),

    history:
        document.getElementById(
            "historySection"
        )

};


function hideDashboardSections() {

    Object.values(
        dashboardSections
    ).forEach(section => {

        if (section) {

            section.classList.add(
                "hidden"
            );

        }

    });


    if (profileSection) {

        profileSection.classList.add(
            "hidden"
        );

    }

}


function showHome() {

    hideDashboardSections();

    resultPreview.classList.add(
        "hidden"
    );

    document.querySelector(
        ".stylist-card"
    ).classList.remove(
        "hidden"
    );

}


function showFavorites() {

    hideDashboardSections();


    document.querySelector(
        ".stylist-card"
    ).classList.add(
        "hidden"
    );


    resultPreview.classList.add(
        "hidden"
    );


    dashboardSections.favorites
        .classList.remove(
            "hidden"
        );


    renderFavorites();

}


function showLooks() {

    hideDashboardSections();


    document.querySelector(
        ".stylist-card"
    ).classList.add(
        "hidden"
    );


    resultPreview.classList.add(
        "hidden"
    );


    dashboardSections.looks
        .classList.remove(
            "hidden"
        );


    renderLooks();

}


function showHistory() {

    hideDashboardSections();


    document.querySelector(
        ".stylist-card"
    ).classList.add(
        "hidden"
    );


    resultPreview.classList.add(
        "hidden"
    );


    dashboardSections.history
        .classList.remove(
            "hidden"
        );


    renderHistory();

}


/* ================================
   NAV EVENTS
   ================================= */

navItems.forEach(
    item => {

        item.addEventListener(
            "click",
            function (event) {

                event.preventDefault();


                navItems.forEach(
                    nav =>
                        nav.classList.remove(
                            "active"
                        )
                );


                this.classList.add(
                    "active"
                );


                const page =
                    this.dataset.page;


                if (page === "home") {

                    showHome();

                }


                else if (
                    page === "favorites"
                ) {

                    showFavorites();

                }


                else if (
                    page === "looks"
                ) {

                    showLooks();

                }


                else if (
                    page === "history"
                ) {

                    showHistory();

                }


                else if (
                    page === "recommendations"
                ) {

                    showHome();

                    resultPreview
                        .classList
                        .remove("hidden");

                }

            }
        );

    }
);


/* ================================
   MY LOOKS
   ================================= */

function renderLooks() {

    const grid =
        document.getElementById(
            "looksGrid"
        );


    if (!grid) return;


    const history =
        getHistory();


    if (history.length === 0) {

        grid.innerHTML = `

            <div class="empty-state">

                <div class="empty-state-icon">
                    👗
                </div>

                <h3>
                    No looks created yet
                </h3>

                <p>
                    Start by creating
                    your first personalized look.
                </p>

            </div>

        `;

        return;

    }


    grid.innerHTML = "";


    history.forEach(
        (look, index) => {

            const card =
                document.createElement("div");


            card.className =
                "saved-card";


            const image =
                getBestLookImage(
                    look.outfit,
                    look.hair,
                    look.makeup,
                    look.glasses
                );


            card.innerHTML = `

                <img
                    class="saved-card-image"
                    src="${image}"
                    alt="${look.outfit}"
                >

                <div class="saved-card-body">

                    <div class="saved-card-title">
                        ${look.outfit}
                    </div>

                    <div class="saved-card-meta">

                        👓 ${look.glasses}<br>
                        💇 ${look.hair}<br>
                        💄 ${look.makeup}<br>
                        🎯 ${look.occasion}

                    </div>

                    <div class="saved-card-footer">

                        <span class="saved-score">
                            ${look.score}
                        </span>

                    </div>

                </div>

            `;


            grid.appendChild(
                card
            );

        }
    );

}


/* ================================
   CLEAR HISTORY
   ================================= */

const clearHistoryBtn =
    document.getElementById(
        "clearHistoryBtn"
    );


if (clearHistoryBtn) {

    clearHistoryBtn.addEventListener(
        "click",
        function () {

            localStorage.removeItem(
                HISTORY_KEY
            );


            renderHistory();


            renderLooks();

        }
    );

}


/* ================================
   CREATE NEW LOOK
   ================================= */

const createLookFromDashboard =
    document.getElementById(
        "createLookFromDashboard"
    );


if (createLookFromDashboard) {

    createLookFromDashboard.addEventListener(
        "click",
        function () {

            hideDashboardSections();


            document.querySelector(
                ".stylist-card"
            ).classList.remove(
                "hidden"
            );


            document.querySelector(
                "[data-page='home']"
            ).click();


            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}
/* =====================================================
   PART 6 — PROFILE DASHBOARD LOGIC
   ===================================================== */

const profileSection =
    document.getElementById(
        "profileSection"
    );


/* ================================
   PROFILE ELEMENTS
   ================================= */

const profileFaceShape =
    document.getElementById(
        "profileFaceShape"
    );

const profileSkinTone =
    document.getElementById(
        "profileSkinTone"
    );

const profileBodyShape =
    document.getElementById(
        "profileBodyShape"
    );

const profileHeight =
    document.getElementById(
        "profileHeight"
    );

const profileOccasion =
    document.getElementById(
        "profileOccasion"
    );

const profilePersonality =
    document.getElementById(
        "profilePersonality"
    );

const profileTagline =
    document.getElementById(
        "profileTagline"
    );

const profileOverallScore =
    document.getElementById(
        "profileOverallScore"
    );

const profileSummaryText =
    document.getElementById(
        "profileSummaryText"
    );

const styleTags =
    document.getElementById(
        "styleTags"
    );


/* ================================
   PROFILE TAG GENERATOR
   ================================= */

function generateStyleTags(
    personality,
    occasion,
    outfit
) {

    const tags = [];


    if (
        personality.includes("Romantic")
    ) {

        tags.push("💕 Feminine");
        tags.push("🌸 Romantic");
        tags.push("✨ Soft");

    }


    else if (
        personality.includes("Bold")
    ) {

        tags.push("🔥 Bold");
        tags.push("✨ Confident");
        tags.push("🎀 Playful");

    }


    else if (
        personality.includes("Classic")
    ) {

        tags.push("🤍 Classic");
        tags.push("✨ Refined");
        tags.push("👗 Timeless");

    }


    else {

        tags.push("✨ Elegant");
        tags.push("🌸 Soft");
        tags.push("💕 Feminine");

    }


    if (
        occasion === "Date"
    ) {

        tags.push("💕 Date-ready");

    }

    else if (
        occasion === "University"
    ) {

        tags.push("🎓 Casual");

    }

    else if (
        occasion === "Work"
    ) {

        tags.push("💼 Polished");

    }


    if (
        outfit.includes("Old Money")
    ) {

        tags.push("🥂 Old Money");

    }


    if (
        outfit.includes("Korean")
    ) {

        tags.push("🌷 Korean-inspired");

    }


    if (
        outfit.includes("Y2K")
    ) {

        tags.push("💿 Y2K");

    }


    return tags.slice(0, 5);

}


/* ================================
   UPDATE PROFILE
   ================================= */

function updateStyleProfile() {

    if (!profileSection)
        return;


    const faceShape =
        document.getElementById(
            "faceShape"
        ).value;

    const skinTone =
        document.getElementById(
            "skinTone"
        ).value;

    const bodyShape =
        document.getElementById(
            "bodyShape"
        ).value;

    const heightRange =
        document.getElementById(
            "heightRange"
        ).value;

    const occasion =
        document.getElementById(
            "occasion"
        ).value;


    /* --------------------------------
       Use current recommendation
       -------------------------------- */

    const outfit =
        recommendedOutfit &&
        recommendedOutfit.textContent
            ? recommendedOutfit.textContent
            : "Elegant Style";


    /* --------------------------------
       Calculate score
       -------------------------------- */

    const scores =
        calculateDetailedScores(
            faceShape,
            skinTone,
            bodyShape,
            occasion,
            outfit
        );


    const overall =
        Math.round(
            (
                scores.face +
                scores.skin +
                scores.body +
                scores.occasion
            ) / 4
        );


    /* --------------------------------
       Personality
       -------------------------------- */

    calculatePersonality(
        bodyShape,
        occasion,
        outfit
    );


    const personality =
        stylePersonality.textContent;


    const description =
        personalityDescription.textContent;


    /* --------------------------------
       Basic profile
       -------------------------------- */

    profileFaceShape.textContent =
        faceShape;

    profileSkinTone.textContent =
        skinTone;

    profileBodyShape.textContent =
        bodyShape;

    profileHeight.textContent =
        heightRange;

    profileOccasion.textContent =
        occasion;


    /* --------------------------------
       Personality
       -------------------------------- */

    profilePersonality.textContent =
        personality;


    profileTagline.textContent =
        getShortTagline(
            personality
        );


    profileOverallScore.textContent =
        overall + "%";


    /* --------------------------------
       Tags
       -------------------------------- */

    const tags =
        generateStyleTags(
            personality,
            occasion,
            outfit
        );


    styleTags.innerHTML = "";


    tags.forEach(
        tag => {

            const span =
                document.createElement(
                    "span"
                );

            span.className =
                "style-tag";

            span.textContent =
                tag;

            styleTags.appendChild(
                span
            );

        }
    );


    /* --------------------------------
       Summary
       -------------------------------- */

    profileSummaryText.textContent =
        createProfileSummary(
            faceShape,
            skinTone,
            bodyShape,
            heightRange,
            occasion,
            personality,
            description
        );

}


/* ================================
   SHORT PERSONALITY TAGLINE
   ================================= */

function getShortTagline(
    personality
) {

    const taglines = {

        "Soft Elegant":
            "Effortless, feminine and refined.",

        "Romantic & Feminine":
            "Soft, graceful and beautifully romantic.",

        "Bold & Playful":
            "Confident, expressive and full of personality.",

        "Classic & Refined":
            "Polished, timeless and effortlessly sophisticated.",

        "Effortless & Cute":
            "Relaxed, youthful and naturally charming.",

        "Modern & Polished":
            "Clean, confident and contemporary."

    };


    return (
        taglines[personality]
        ||
        "A style identity designed around you."
    );

}


/* ================================
   PROFILE SUMMARY
   ================================= */

function createProfileSummary(
    faceShape,
    skinTone,
    bodyShape,
    heightRange,
    occasion,
    personality,
    description
) {

    return `
        Your style profile is built around a
        ${faceShape.toLowerCase()} face shape,
        ${skinTone.toLowerCase()} skin tone,
        ${bodyShape.toLowerCase()} body shape
        and ${heightRange} height range.

        Your current style personality is
        ${personality}.
        ${description}

        For ${occasion.toLowerCase()} occasions,
        Aurakit prioritizes looks that balance
        your natural features with an appropriate
        and flattering overall style.
    `;

}


/* ================================
   SAFE PROFILE REFRESH
   ================================= */

function updateStyleProfileIfReady() {

    if (typeof updateStyleProfile === "function") {
        updateStyleProfile();
    }

}


/* ================================
   PROFILE NAVIGATION
   ================================= */

document.querySelectorAll(
    "[data-page='profile']"
).forEach(
    item => {

        item.addEventListener(
            "click",
            function (event) {

                event.preventDefault();


                document.querySelectorAll(
                    ".nav-item"
                ).forEach(
                    nav =>
                        nav.classList.remove(
                            "active"
                        )
                );


                this.classList.add(
                    "active"
                );


                document.querySelector(
                    ".stylist-card"
                ).classList.add(
                    "hidden"
                );


                resultPreview.classList.add(
                    "hidden"
                );


                hideDashboardSections();


                profileSection.classList.remove(
                    "hidden"
                );


                updateStyleProfile();


                window.scrollTo({

                    top: 0,

                    behavior: "smooth"

                });

            }
        );

    }
);


/* ================================
   EDIT PROFILE BUTTON
   ================================= */

const editProfileDashboard =
    document.getElementById(
        "editProfileDashboard"
    );


if (editProfileDashboard) {

    editProfileDashboard.addEventListener(
        "click",
        function () {

            profileSection.classList.add(
                "hidden"
            );


            document.querySelector(
                ".stylist-card"
            ).classList.remove(
                "hidden"
            );


            document.querySelector(
                "[data-page='home']"
            ).click();


            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}
/* =====================================================
   PART 7 — COLOR PALETTE ENGINE
   ===================================================== */


/* ================================
   COLOR PALETTE DATABASE
   ================================= */

const COLOR_GUIDE = {

    Fair: {

        description:
            "Soft and delicate shades create a bright, balanced and feminine appearance.",

        best: [
            ["Dusty Rose", "#C98D9C"],
            ["Soft Pink", "#E8B7C1"],
            ["Peach", "#E9A17E"],
            ["Mauve", "#A96C7B"],
            ["Soft Burgundy", "#7E3044"],
            ["Sage", "#A6AD8A"]
        ],

        neutrals: [
            ["Ivory", "#F7F0E2"],
            ["Cream", "#EFE1C7"],
            ["Soft Beige", "#D8C2A7"],
            ["Light Brown", "#A9856C"],
            ["Taupe", "#8C7A70"]
        ],

        makeup: [
            ["Soft Pink", "#D990A3"],
            ["Peach", "#D98B70"],
            ["Rose", "#B85C72"],
            ["Mauve", "#98596B"]
        ],

        tip:
            "Choose soft, muted colors for everyday outfits. Pink, peach and rose shades work beautifully as accent colors while cream and beige make excellent neutrals."

    },


    Medium: {

        description:
            "Warm, balanced and versatile tones allow you to wear both soft and rich colors beautifully.",

        best: [
            ["Warm Beige", "#D4B08A"],
            ["Caramel", "#B9794B"],
            ["Terracotta", "#B95F45"],
            ["Rose Brown", "#A45C63"],
            ["Olive", "#77734A"],
            ["Warm Cream", "#F1E4CF"]
        ],

        neutrals: [
            ["Cream", "#F1E4CF"],
            ["Camel", "#BA8C65"],
            ["Warm Beige", "#C6A17D"],
            ["Brown", "#825E48"],
            ["Mocha", "#67483D"]
        ],

        makeup: [
            ["Peach Nude", "#BF765F"],
            ["Caramel", "#A96045"],
            ["Rose Brown", "#96505C"],
            ["Warm Coral", "#C96B5C"]
        ],

        tip:
            "Medium skin tones work especially well with warm neutrals, terracotta, caramel and rose-brown shades. Use cream or beige as a base and add richer colors as accents."

    },


    Tan: {

        description:
            "Warm and earthy colors enhance golden undertones and create a naturally radiant appearance.",

        best: [
            ["Terracotta", "#B85F43"],
            ["Cinnamon", "#9A5B3C"],
            ["Warm Gold", "#C39343"],
            ["Coral", "#D66F62"],
            ["Olive", "#707044"],
            ["Chocolate", "#68402F"]
        ],

        neutrals: [
            ["Warm Cream", "#E8D6B9"],
            ["Camel", "#B98759"],
            ["Caramel", "#A96D47"],
            ["Chocolate", "#68402F"],
            ["Warm Gray", "#776B63"]
        ],

        makeup: [
            ["Terracotta", "#B8624D"],
            ["Cinnamon", "#95513F"],
            ["Bronze", "#996137"],
            ["Warm Rose", "#A95761"]
        ],

        tip:
            "Earthy shades such as terracotta, cinnamon, olive and chocolate are strong wardrobe colors. Add warm gold or coral details for a brighter finish."

    },


    Brown: {

        description:
            "Rich jewel and earthy shades create beautiful contrast and bring warmth to deeper skin tones.",

        best: [
            ["Chocolate", "#633D32"],
            ["Burgundy", "#762D40"],
            ["Burnt Peach", "#C36D55"],
            ["Golden", "#B88A42"],
            ["Deep Rose", "#914D60"],
            ["Cream", "#E9D9C0"]
        ],

        neutrals: [
            ["Cream", "#E9D9C0"],
            ["Cognac", "#956044"],
            ["Chocolate", "#633D32"],
            ["Espresso", "#432D29"],
            ["Warm Taupe", "#756057"]
        ],

        makeup: [
            ["Chocolate", "#753F35"],
            ["Burgundy", "#7D3044"],
            ["Deep Rose", "#914D60"],
            ["Burnt Peach", "#B96650"]
        ],

        tip:
            "Rich burgundy, chocolate and deep rose create elegant contrast. Use cream and warm beige when you want a softer, more balanced outfit."

    },


    "Deep/Dark": {

        description:
            "Deep, saturated shades and warm jewel tones create striking contrast and definition.",

        best: [
            ["Wine", "#6E263D"],
            ["Plum", "#62304F"],
            ["Rich Gold", "#B58A38"],
            ["Cocoa", "#59392F"],
            ["Berry", "#8A3458"],
            ["Warm Cream", "#E6D3B5"]
        ],

        neutrals: [
            ["Warm Ivory", "#E6D3B5"],
            ["Caramel", "#A96E47"],
            ["Cocoa", "#59392F"],
            ["Espresso", "#382622"],
            ["Deep Taupe", "#68574F"]
        ],

        makeup: [
            ["Wine", "#702840"],
            ["Berry", "#8A3458"],
            ["Plum", "#693555"],
            ["Cocoa", "#673B31"]
        ],

        tip:
            "Deep jewel tones such as wine, plum and berry can become statement colors. Balance them with warm cream, caramel or cocoa neutrals."

    }

};


/* ================================
   PALETTE ELEMENTS
   ================================= */

const paletteSection =
    document.getElementById(
        "paletteSection"
    );

const paletteSkinTone =
    document.getElementById(
        "paletteSkinTone"
    );

const paletteDescription =
    document.getElementById(
        "paletteDescription"
    );

const miniColorRow =
    document.getElementById(
        "miniColorRow"
    );

const bestColorsGrid =
    document.getElementById(
        "bestColorsGrid"
    );

const neutralColorsGrid =
    document.getElementById(
        "neutralColorsGrid"
    );

const makeupColorsGrid =
    document.getElementById(
        "makeupColorsGrid"
    );

const paletteTipText =
    document.getElementById(
        "paletteTipText"
    );

const copyPaletteBtn =
    document.getElementById(
        "copyPaletteBtn"
    );


/* ================================
   RENDER PALETTE
   ================================= */

function renderPaletteDashboard() {

    if (!paletteSection)
        return;


    const skinTone =
        document.getElementById(
            "skinTone"
        ).value;


    const data =
        COLOR_GUIDE[skinTone]
        || COLOR_GUIDE.Medium;


    /* --------------------------------
       Header
       -------------------------------- */

    paletteSkinTone.textContent =
        skinTone;


    paletteDescription.textContent =
        data.description;


    paletteTipText.textContent =
        data.tip;


    /* --------------------------------
       Mini colors
       -------------------------------- */

    miniColorRow.innerHTML = "";


    data.best.forEach(
        color => {

            const swatch =
                document.createElement(
                    "div"
                );


            swatch.className =
                "mini-color";


            swatch.style.background =
                color[1];


            swatch.title =
                `${color[0]} ${color[1]}`;


            miniColorRow.appendChild(
                swatch
            );

        }
    );


    /* --------------------------------
       Best Colors
       -------------------------------- */

    bestColorsGrid.innerHTML = "";


    data.best.forEach(
        color => {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "palette-color-card";


            card.innerHTML = `

                <div
                    class="palette-color-swatch"
                    style="background:${color[1]}"
                ></div>

                <div class="palette-color-info">

                    <strong>
                        ${color[0]}
                    </strong>

                    <span>
                        ${color[1]}
                    </span>

                </div>

            `;


            bestColorsGrid.appendChild(
                card
            );

        }
    );


    /* --------------------------------
       Neutral Colors
       -------------------------------- */

    neutralColorsGrid.innerHTML = "";


    data.neutrals.forEach(
        color => {

            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "neutral-item";


            item.innerHTML = `

                <div
                    class="neutral-swatch"
                    style="background:${color[1]}"
                ></div>

                <div>

                    <strong>
                        ${color[0]}
                    </strong>

                    <span>
                        ${color[1]}
                    </span>

                </div>

            `;


            neutralColorsGrid.appendChild(
                item
            );

        }
    );


    /* --------------------------------
       Makeup colors
       -------------------------------- */

    makeupColorsGrid.innerHTML = "";


    data.makeup.forEach(
        color => {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "makeup-color-card";


            card.innerHTML = `

                <div
                    class="makeup-swatch"
                    style="background:${color[1]}"
                ></div>

                <div>

                    <strong>
                        ${color[0]}
                    </strong>

                    <span>
                        ${color[1]}
                    </span>

                </div>

            `;


            makeupColorsGrid.appendChild(
                card
            );

        }
    );

}


/* ================================
   COPY HEX CODES
   ================================= */

if (copyPaletteBtn) {

    copyPaletteBtn.addEventListener(
        "click",
        async function () {

            const skinTone =
                document.getElementById(
                    "skinTone"
                ).value;


            const data =
                COLOR_GUIDE[skinTone]
                || COLOR_GUIDE.Medium;


            const codes =
                data.best
                    .map(color => color[1])
                    .join("  ");


            try {

                await navigator.clipboard.writeText(
                    codes
                );


                this.innerHTML = `
                    <i class="fa-solid fa-check"></i>
                    Copied!
                `;


                setTimeout(() => {

                    this.innerHTML = `
                        <i class="fa-regular fa-copy"></i>
                        Copy Color Codes
                    `;

                }, 1800);


            } catch (error) {

                alert(
                    "Unable to copy color codes."
                );

            }

        }
    );

}

/* =====================================================
   COLOR PALETTE NAVIGATION
   ===================================================== */

const paletteNavItem =
    document.querySelector(
        "[data-page='palette']"
    );

if (paletteNavItem) {

    paletteNavItem.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            navItems.forEach(nav =>
                nav.classList.remove("active")
            );

            this.classList.add("active");

            document.querySelector(
                ".stylist-card"
            ).classList.add("hidden");

            resultPreview.classList.add(
                "hidden"
            );

            hideDashboardSections();

            if (paletteSection) {
                paletteSection.classList.remove(
                    "hidden"
                );
                renderPaletteDashboard();
            }

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );
}
/* =====================================================
   AURAKIT — AI STYLIST FIX
   ===================================================== */

const aiStylistSection =
    document.getElementById("aiStylistSection");

const chatMessages =
    document.getElementById("chatMessages");

const chatInput =
    document.getElementById("chatInput");

const sendChatBtn =
    document.getElementById("sendChatBtn");

const aiProfileTags =
    document.getElementById("aiProfileTags");


/* ================================
   GET CURRENT PROFILE
   ================================= */

function getCurrentAIProfile() {

    return {

        face:
            document.getElementById("faceShape")?.value
            || "Oval",

        skin:
            document.getElementById("skinTone")?.value
            || "Medium",

        body:
            document.getElementById("bodyShape")?.value
            || "Fit",

        height:
            document.getElementById("heightRange")?.value
            || "155–168 cm",

        occasion:
            document.getElementById("occasion")?.value
            || "University",

        glasses:
            recommendedGlasses?.textContent
            || "Recommended glasses",

        hair:
            recommendedHair?.textContent
            || "Recommended hairstyle",

        makeup:
            recommendedMakeup?.textContent
            || "Recommended makeup",

        outfit:
            recommendedOutfit?.textContent
            || "Recommended outfit",

        score:
            matchScore?.textContent
            || "—"

    };

}


/* ================================
   UPDATE PROFILE TAGS
   ================================= */

function updateAIProfileSnapshot() {

    if (!aiProfileTags) return;

    const profile =
        getCurrentAIProfile();

    aiProfileTags.innerHTML = `

        <span>
            Face: ${profile.face}
        </span>

        <span>
            Skin: ${profile.skin}
        </span>

        <span>
            Body: ${profile.body}
        </span>

        <span>
            Height: ${profile.height}
        </span>

        <span>
            Occasion: ${profile.occasion}
        </span>

    `;

}


/* ================================
   ADD CHAT MESSAGE
   ================================= */

function addAIMessage(
    text,
    type = "ai"
) {

    if (!chatMessages) return;

    const message =
        document.createElement("div");

    message.className =
        `message ${type}-message`;


    const avatar =
        document.createElement("div");

    avatar.className =
        "message-avatar";

    avatar.textContent =
        type === "ai"
            ? "✨"
            : "K";


    const bubble =
        document.createElement("div");

    bubble.className =
        "message-bubble";


    /*
       Escape HTML so user input
       cannot create unwanted markup.
    */

    const safeText =
        String(text)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");


    bubble.innerHTML =
        safeText
            .split("\n")
            .filter(line => line.trim())
            .map(line => `<p>${line}</p>`)
            .join("");


    message.appendChild(avatar);

    message.appendChild(bubble);

    chatMessages.appendChild(message);


    chatMessages.scrollTop =
        chatMessages.scrollHeight;

}


/* ================================
   TYPING INDICATOR
   ================================= */

function showAITyping() {

    if (!chatMessages) return;


    const typing =
        document.createElement("div");

    typing.className =
        "message ai-message";

    typing.id =
        "aiTyping";


    typing.innerHTML = `

        <div class="message-avatar">
            ✨
        </div>

        <div class="message-bubble">

            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>

        </div>

    `;


    chatMessages.appendChild(typing);

    chatMessages.scrollTop =
        chatMessages.scrollHeight;

}


function hideAITyping() {

    const typing =
        document.getElementById(
            "aiTyping"
        );

    if (typing) {
        typing.remove();
    }

}


/* ================================
   COLOR ADVICE
   ================================= */

function getAIColorAdvice(
    skinTone
) {

    const palette = {

        Fair:
            "Dusty Rose, Soft Pink, Peach, Mauve and Cream",

        Medium:
            "Caramel, Terracotta, Rose Brown, Olive and Warm Cream",

        Tan:
            "Terracotta, Cinnamon, Warm Gold, Coral and Chocolate",

        Brown:
            "Burgundy, Chocolate, Deep Rose, Golden and Cream",

        "Deep/Dark":
            "Wine, Plum, Berry, Rich Gold and Cocoa"

    };


    return (
        palette[skinTone]
        || palette.Medium
    );

}


/* ================================
   AI RESPONSE ENGINE
   ================================= */

function getAIResponse(
    question
) {

    const profile =
        getCurrentAIProfile();


    const q =
        question
            .toLowerCase()
            .trim();


    /* GREETING */

    if (
        q.includes("hello") ||
        q === "hi" ||
        q.includes("hey")
    ) {

        return `
Hi! ✨ I'm your Aurakit Stylist.

I already know your current style profile, so you can ask me about outfits, hair, makeup, colors or your complete look.
`;

    }


    /* DATE */

    if (
        q.includes("date") ||
        q.includes("romantic")
    ) {

        return `
For a date, I recommend ${profile.outfit}. 💕
Pair it with ${profile.hair} and ${profile.makeup}.

Because your face shape is ${profile.face}, ${profile.glasses} would also work nicely.

Keep the overall look soft, balanced and comfortable.
`;

    }


    /* COLOR */

    if (
        q.includes("color") ||
        q.includes("colour") ||
        q.includes("colours") ||
        q.includes("colors")
    ) {

        return `
For your ${profile.skin} skin tone, I'd start with ${getAIColorAdvice(profile.skin)}. 🎨

Try using one stronger color with a neutral base so your outfit does not feel too heavy.
`;

    }


    /* HAIR */

    if (
        q.includes("hair") ||
        q.includes("hairstyle")
    ) {

        return `
For your ${profile.face} face shape, I recommend ${profile.hair}. 💇

This style is selected to create a balanced overall appearance.
`;

    }


    /* MAKEUP */

    if (
        q.includes("makeup") ||
        q.includes("make up")
    ) {

        return `
For your ${profile.skin} skin tone, I'd recommend ${profile.makeup}. 💄

Keep the makeup intensity balanced with your outfit and hairstyle.
`;

    }


    /* OUTFIT */

    if (
        q.includes("outfit") ||
        q.includes("wear") ||
        q.includes("clothes") ||
        q.includes("dress")
    ) {

        return `
For your ${profile.occasion} occasion, I recommend ${profile.outfit}. 👗

It is matched with your ${profile.body} body shape and ${profile.height} height range.
`;

    }


    /* COMPLETE LOOK */

    if (
        q.includes("complete") ||
        q.includes("full look") ||
        q.includes("whole look")
    ) {

        return `
Here's your complete Aurakit look: ✨

👓 ${profile.glasses}
💇 ${profile.hair}
💄 ${profile.makeup}
👗 ${profile.outfit}

Current match score: ${profile.score}

This combination is based on your ${profile.face} face shape, ${profile.skin} skin tone, ${profile.body} body shape and ${profile.occasion} occasion.
`;

    }


    /* WHY */

    if (
        q.includes("why") ||
        q.includes("suit me") ||
        q.includes("suits me")
    ) {

        return `
This look is recommended because Aurakit combines several parts of your profile:

• Face shape → ${profile.glasses} + ${profile.hair}
• Skin tone → ${profile.makeup}
• Body shape + height → ${profile.outfit}
• Occasion → ${profile.occasion}

The goal is to make the complete look feel balanced and appropriate for you.
`;

    }


    /* DEFAULT */

    return `
I can help you with:

💕 Date outfit
🎨 Colors
💇 Hairstyles
💄 Makeup
👗 Outfit ideas
✨ Complete look

For example, try:
"What should I wear for a date?"
`;

}


/* ================================
   SEND MESSAGE
   ================================= */

function sendAIChatMessage() {

    if (!chatInput) return;


    const question =
        chatInput.value.trim();


    if (!question) return;


    addAIMessage(
        question,
        "user"
    );


    chatInput.value = "";


    showAITyping();


    setTimeout(() => {

        hideAITyping();


        const answer =
            getAIResponse(
                question
            );


        addAIMessage(
            answer,
            "ai"
        );

    }, 600);

}


/* ================================
   SEND BUTTON
   ================================= */

if (sendChatBtn) {

    sendChatBtn.addEventListener(
        "click",
        sendAIChatMessage
    );

}


/* ================================
   ENTER KEY
   ================================= */

if (chatInput) {

    chatInput.addEventListener(
        "keydown",
        function(event) {

            if (
                event.key === "Enter"
            ) {

                event.preventDefault();

                sendAIChatMessage();

            }

        }
    );

}


/* ================================
   QUICK QUESTIONS
   ================================= */

document
    .querySelectorAll(".quick-question")
    .forEach(button => {

        button.addEventListener(
            "click",
            function() {

                if (!chatInput)
                    return;


                chatInput.value =
                    this.dataset.question
                    || "";


                sendAIChatMessage();

            }
        );

    });


/* ================================
   AI NAVIGATION
   ================================= */

document
    .querySelectorAll(
        "[data-page='ai-stylist']"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            function(event) {

                event.preventDefault();


                /*
                   Active nav
                */

                document
                    .querySelectorAll(
                        ".nav-item"
                    )
                    .forEach(nav => {

                        nav.classList.remove(
                            "active"
                        );

                    });


                this.classList.add(
                    "active"
                );


                /*
                   Hide normal pages
                */

                const form =
                    document.querySelector(
                        ".stylist-card"
                    );

                if (form) {

                    form.classList.add(
                        "hidden"
                    );

                }


                if (resultPreview) {

                    resultPreview.classList.add(
                        "hidden"
                    );

                }


                if (
                    typeof hideDashboardSections ===
                    "function"
                ) {

                    hideDashboardSections();

                }


                if (profileSection) {

                    profileSection.classList.add(
                        "hidden"
                    );

                }


                if (paletteSection) {

                    paletteSection.classList.add(
                        "hidden"
                    );

                }


                /*
                   Show AI
                */

                if (aiStylistSection) {

                    aiStylistSection.classList.remove(
                        "hidden"
                    );

                }


                updateAIProfileSnapshot();


                window.scrollTo({

                    top: 0,

                    behavior: "smooth"

                });

            }
        );

    });

/* =====================================================
   PART 8 — COMPLETE NAVIGATION + SETTINGS FIX
   ===================================================== */
(function(){
    const settingsSection = document.getElementById('settingsSection');
    const form = document.querySelector('.stylist-card');
    const allSections = [
        document.getElementById('resultPreview'),
        document.getElementById('favoritesSection'),
        document.getElementById('looksSection'),
        document.getElementById('historySection'),
        document.getElementById('profileSection'),
        document.getElementById('paletteSection'),
        document.getElementById('aiStylistSection'),
        document.getElementById('lookBuilderSection'),
        settingsSection
    ].filter(Boolean);

    function hideAll(){
        allSections.forEach(s=>s.classList.add('hidden'));
        if(form) form.classList.add('hidden');
    }
    function activate(item){
        document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
        item.classList.add('active');
    }
    function openPage(page,item){
        activate(item); hideAll(); window.scrollTo({top:0,behavior:'smooth'});
        if(page==='home'){ if(form) form.classList.remove('hidden'); return; }
        if(page==='recommendations'){ if(form) form.classList.remove('hidden'); const r=document.getElementById('resultPreview'); if(r) r.classList.remove('hidden'); return; }
        if(page==='profile'){ const s=document.getElementById('profileSection'); if(s) s.classList.remove('hidden'); if(typeof updateStyleProfile==='function') updateStyleProfile(); return; }
        if(page==='palette'){ const s=document.getElementById('paletteSection'); if(s) s.classList.remove('hidden'); if(typeof renderPaletteDashboard==='function') renderPaletteDashboard(); return; }
        if(page==='ai-stylist'){ const s=document.getElementById('aiStylistSection'); if(s) s.classList.remove('hidden'); if(typeof updateAIProfileSnapshot==='function') updateAIProfileSnapshot(); return; }
        if(page==='builder'){ const s=document.getElementById('lookBuilderSection'); if(s) s.classList.remove('hidden'); if(typeof initBuilder==='function') initBuilder(); return; }
        if(page==='favorites'){ const s=document.getElementById('favoritesSection'); if(s) s.classList.remove('hidden'); if(typeof renderFavorites==='function') renderFavorites(); return; }
        if(page==='looks'){ const s=document.getElementById('looksSection'); if(s) s.classList.remove('hidden'); if(typeof renderLooks==='function') renderLooks(); return; }
        if(page==='history'){ const s=document.getElementById('historySection'); if(s) s.classList.remove('hidden'); if(typeof renderHistory==='function') renderHistory(); return; }
        if(page==='settings'){ if(settingsSection) settingsSection.classList.remove('hidden'); }
    }
    document.querySelectorAll('.nav-item').forEach(item=>{
        item.addEventListener('click',e=>{ e.preventDefault(); openPage(item.dataset.page,item); });
    });

    const profileBtn=document.querySelector('.profile-button');
    if(profileBtn){ profileBtn.addEventListener('click',()=>{ const item=document.querySelector('[data-page="profile"]'); if(item) openPage('profile',item); }); }
    const premiumBtn=document.querySelector('.premium-card button');
    if(premiumBtn){ premiumBtn.addEventListener('click',()=>alert('Premium features are coming soon ✨')); }

    const dark=document.getElementById('darkModeToggle');
    const anim=document.getElementById('animationsToggle');
    const reset=document.getElementById('resetDataBtn');
    const DARK_KEY='aurakit_dark_mode'; const ANIM_KEY='aurakit_animations';
    if(dark){ dark.checked=localStorage.getItem(DARK_KEY)==='true'; document.body.classList.toggle('dark-mode',dark.checked); dark.addEventListener('change',()=>{localStorage.setItem(DARK_KEY,dark.checked);document.body.classList.toggle('dark-mode',dark.checked);}); }
    if(anim){ const saved=localStorage.getItem(ANIM_KEY); anim.checked=saved===null?true:saved==='true'; document.body.classList.toggle('no-animations',!anim.checked); anim.addEventListener('change',()=>{localStorage.setItem(ANIM_KEY,anim.checked);document.body.classList.toggle('no-animations',!anim.checked);}); }
    if(reset){ reset.addEventListener('click',()=>{ if(confirm('Reset all saved looks, favorites and history?')){ ['aurakit_history','aurakit_favorites','aurakit_looks','history','favorites','savedLooks'].forEach(k=>localStorage.removeItem(k)); if(typeof renderFavorites==='function') renderFavorites(); if(typeof renderLooks==='function') renderLooks(); if(typeof renderHistory==='function') renderHistory(); alert('Saved data has been reset.'); }}); }
})();

/* TOP 3 UNIQUE VISUAL RECOMMENDATIONS */
function uniqueTopThree(list, preferred){const r=[];const add=x=>{if(x&&!r.includes(x)&&r.length<3)r.push(x)};add(preferred);list.forEach(add);return r.slice(0,3);}
function renderRecommendationCards(id,category,items){const el=document.getElementById(id);if(!el)return;el.innerHTML=items.map((item,i)=>`<article class="recommendation-card"><div class="recommendation-image"><img src="${getImage(category,item)}" alt="${item}"><span class="recommendation-rank">${i===0?'Best Match':'Top '+(i+1)}</span></div><div class="recommendation-info"><span>${category==='hair'?'HAIRSTYLE':category.toUpperCase()}</span><h4>${item}</h4></div></article>`).join('');}
function updateTopThreeRecommendations(faceShape,bodyShape,heightRange,occasion,outfit,hair,glasses){const f=FACE_SHAPE_LOOKUP[faceShape]||FACE_SHAPE_LOOKUP.Oval,b=OUTFIT_LOOKS[bodyShape]||OUTFIT_LOOKS.Fit,p=[...(b[heightRange]||[]),...(((OCCASION_PREFERENCE[occasion]||{}).outfits)||[])];renderRecommendationCards('outfitRecommendations','outfit',uniqueTopThree(p,outfit));renderRecommendationCards('hairRecommendations','hair',uniqueTopThree(f.hair||[],hair));renderRecommendationCards('glassesRecommendations','glasses',uniqueTopThree(f.glasses||[],glasses));}
