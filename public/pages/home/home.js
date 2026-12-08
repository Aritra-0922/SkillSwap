import { replaceSubStrings } from "../../shared/js/commonFunctions/replaceSubStrings.js";


const header = document.querySelector("header");

async function addHeader() {
    const response = await fetch("../../shared/components/header/header.html");
    let headerHtml = await response.text();

    // array of replacing path in headerHtml(header html code)
    const pathToReplace_arr = [
                                "../../css/global.css",
                                "header.css",
                                "../../assets/logos/SkillSwapLogo.png"
                            ];

    // path to replace
    const replacePath_arr = [
                            "../../shared/css/global.css",
                            "../../shared/components/header/header.css",
                            "../../shared/assets/logos/SkillSwapLogo.png"
                        ];

    headerHtml = replaceSubStrings(headerHtml, pathToReplace_arr, replacePath_arr);

    header.innerHTML = headerHtml;
}

addHeader();

// HEADER ADD DONE



// bring the student card html
async function addCards() {
    // bring the student cards html
    const cardResponse = await fetch("../../shared/components/cards/profile_card/profile-card.html");
    let standardCardHtml_ = await cardResponse.text();
    const standardCardHtml = replaceSubStrings(standardCardHtml_, ["../../../css/global.css", "profile-card.css"], ["../../shared/css/global.css", "../../shared/components/cards/profile_card/profile-card.css"]);
    let cardHtml = standardCardHtml;


    // bring all the students
    const allStudentJsonResponse = await fetch("../../shared/assets/jsons/studentCards.json");
    const obj = await allStudentJsonResponse.json();

    const students = obj.students;  // all students array


    const oldCardValue = [
        "$NAME$", "$HEADLINE$", "$MC_NUMBER$", "$EXPERIENCE_LEVEL$"
    ]

    let newCardValue = [];
    let studentCards = [];
    let card;
    students.forEach(student => {
        newCardValue = ["name", "headline", "mutualConnections", "proficiencyLevel"].map((key) => student[key])

        cardHtml = replaceSubStrings(cardHtml, oldCardValue, newCardValue);
        card = document.createElement("div");
        card.innerHTML = cardHtml;

        studentCards.push(card);

        cardHtml = standardCardHtml;
    });

    const cardSection = document.querySelector("#studentCardSection");
    cardSection.append(...studentCards);
}

addCards();