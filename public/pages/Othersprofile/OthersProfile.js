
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


window.sendRequest = function(btn) {
    btn.innerText = "✓ Request sent";
    btn.disabled = true;
};
