// -----------------

// Dark_mode

// Let Element

// Image
let Claire = document.getElementById("Lumineux")

// Body
let bodyElement = document.getElementById("Corps")

// Header
let headElement = document.getElementById("Head ID")
let theadElement = document.getElementById("titre head ID")
let boutonheadElement = document.getElementById("Bouton head ID")
let burgerbtnElement = document.getElementById("burger_btn_ID")
let panelElement = document.getElementById("panel_ID")

// Main
let MaintexteElement = document.getElementById("main_texte_ID")
let MiseenavantElement = document.getElementById("mise_en_avant_ID") 
let CartemiseenavantElement = document.getElementById("Carte_mise_avant_ID")

// Footer
let FootElement = document.getElementById("Foot_ID")
let ContacteElement = document.getElementById("Contacte_ID")
let DroitElement = document.getElementById("Droit_ID")
let AppelElement = document.getElementById("Appel_ID")
let LegaliteElement = document.getElementById("Legalite_ID")

// Lien appelle
let PikachuElement = document.getElementById("Pikachu_ID") 
let TamamushiElement = document.getElementById("Tamamushi_ID")
let Dracofeu1Element = document.getElementById("Dracofeu1_ID")
let Dracofeu2Element = document.getElementById("Dracofeu2_ID")
let Dracofeu3Element = document.getElementById("Dracofeu3_ID") 
let ActualiteElement = document.getElementById("Actualite_ID")

// Texte appelle
let titleElement = document.getElementById("Texte")
let title1Element = document.getElementById("Texte1")
let title2Element = document.getElementById("Texte2")
let title3Element = document.getElementById("Texte3")
let title4Element = document.getElementById("Texte4")
let title5Element = document.getElementById("Texte5")
let title6Element = document.getElementById("Texte6")
let title7Element = document.getElementById("Texte7")
let title8Element = document.getElementById("Texte8")
let title9Element = document.getElementById("Texte9")
let title10Element = document.getElementById("Texte10")
let title11Element = document.getElementById("Texte11")
let title12Element = document.getElementById("Texte12")
let title13Element = document.getElementById("Texte13")
let title14Element = document.getElementById("Texte14")

//  If [---]
let isDark = true

// Fonction

function Dark_mode() {
    if (isDark) {
        // Si c'est pas dark mode
        // image
        Claire.src = "Nuit_Pokemon.png"
        // Body
        bodyElement.style.backgroundColor = "Black"
        // Header
        headElement.style.backgroundColor = "rgba(44, 44, 44, 1)"
        boutonheadElement.style.backgroundColor = "rgba(44, 44, 44, 1)"
        theadElement.style.backgroundColor = "Grey"
        burgerbtnElement.style.color = "Lightgrey"
        panelElement.style.backgroundColor = "rgba(44, 44, 44, 1)"
        // Main
        MaintexteElement.style.backgroundColor = "Grey"
        MiseenavantElement.style.backgroundColor = "Black"
        CartemiseenavantElement.style.backgroundColor = "Grey"
        // Footer
        FootElement.style.backgroundColor = "rgba(44, 44, 44, 1)"
        ContacteElement.style.backgroundColor = "Grey"
        DroitElement.style.backgroundColor = "Grey"
        AppelElement.style.backgroundColor = "Darkgrey"
        LegaliteElement.style.backgroundColor = "Darkgrey"

        // Lien
        PikachuElement.style.color = "Lightgrey"
        TamamushiElement.style.color = "Lightgrey"
        Dracofeu1Element.style.color = "Lightgrey"
        Dracofeu2Element.style.color = "Lightgrey"
        Dracofeu3Element.style.color = "Lightgrey"
        ActualiteElement.style.color = "Lightgrey"

        // Texte fonction
        titleElement.style.color = "Lightgrey"
        title1Element.style.color = "Lightgrey"
        title2Element.style.color = "Lightgrey"
        title3Element.style.color = "Lightgrey"
        title4Element.style.color = "Lightgrey"
        title5Element.style.color = "Lightgrey"
        title6Element.style.color = "Lightgrey"
        title7Element.style.color = "Lightgrey"
        title8Element.style.color = "Lightgrey"
        title9Element.style.color = "Lightgrey"
        title10Element.style.color = "Lightgrey"
        title11Element.style.color = "Lightgrey"
        title12Element.style.color = "Lightgrey"
        title13Element.style.color = "Lightgrey"
        title14Element.style.color = "Lightgrey"

        isDark = false

    } else {
        // Si c'est dark mode
        // image
        Claire.src = "Jour_Pokemon.png"
        // Body
        bodyElement.style.backgroundColor = "#f0f0e6"
        // Header
        headElement.style.backgroundColor = "rgb(173, 167, 132)"
        boutonheadElement.style.backgroundColor = "rgb(173, 167, 132)"
        theadElement.style.backgroundColor = "rgb(211, 206, 176)"
        burgerbtnElement.style.color = "#83762a"
        panelElement.style.backgroundColor = "rgb(211, 206, 176)"
        // Main
        MaintexteElement.style.backgroundColor = "rgb(228, 224, 206)"
        MiseenavantElement.style.backgroundColor = "#f0f0e6"
        CartemiseenavantElement.style.backgroundColor = "rgb(228, 224, 206)"
        // Footer
        FootElement.style.backgroundColor = "rgb(173, 167, 132)"
        ContacteElement.style.backgroundColor = "rgb(228, 224, 206)"
        DroitElement.style.backgroundColor = "rgb(228, 224, 206)"
        AppelElement.style.backgroundColor = "rgb(228, 224, 206)"
        LegaliteElement.style.backgroundColor = "rgb(228, 224, 206)"

        // Lien
        PikachuElement.style.color = "#83762a"
        TamamushiElement.style.color = "#83762a"
        Dracofeu1Element.style.color = "#83762a"
        Dracofeu2Element.style.color = "#83762a"
        Dracofeu3Element.style.color = "#83762a"
        ActualiteElement.style.color = "#83762a"

        // Texte fonction
        titleElement.style.color = "#83762a"
        title1Element.style.color = "#83762a"
        title2Element.style.color = "#83762a"
        title3Element.style.color = "#83762a"
        title4Element.style.color = "#83762a"
        title5Element.style.color = "#83762a"
        title6Element.style.color = "#83762a"
        title7Element.style.color = "#83762a"
        title8Element.style.color = "#83762a"
        title9Element.style.color = "#83762a"
        title10Element.style.color = "#83762a"
        title11Element.style.color = "#83762a"
        title12Element.style.color = "#83762a"
        title13Element.style.color = "#83762a"
        title14Element.style.color = "#83762a"

        isDark = true
    }

}
