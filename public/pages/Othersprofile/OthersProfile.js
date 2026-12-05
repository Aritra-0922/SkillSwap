
import { replacePaths } from "../../shared/js/commonFunctions/replacePaths.js";


const header = document.querySelector("header");

async function addHeader() {
    const response = await fetch("/SkillSwap/public/shared/components/header/header.html");
    let headerHtml = await response.text();

    // array of replacing path in headerHtml(header html code)
    const pathToReplace_arr = [
                                "../../shared/css/global.css",
                                "header.css",
                                "../../assets/logos/SkillSwapLogo.png"
                            ];

    // path to replace
const replacePath_arr = [
    "/SkillSwap/public/shared/css/global.css",
    "/SkillSwap/public/shared/components/header/header.css",
    "/SkillSwap/public/shared/assets/logos/SkillSwapLogo.png"
];

    headerHtml = replacePaths(headerHtml, pathToReplace_arr, replacePath_arr);

    header.innerHTML = headerHtml;
}

addHeader();


window.sendRequest = function(btn) {
    btn.innerText = "✓ Request sent";
    btn.disabled = true;
};
