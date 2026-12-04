import { replacePaths } from "../../shared/js/commonFunctions/replacePaths.js";


const header = document.querySelector("header");

async function addHeader() {
    const response = await fetch("../../shared/components/header/header.html");
    let headerHtml = await response.text();

    // array of replacing path in headerHtml(header html code)
    const pathToReplace_arr = [
                                "../../css/global.css",
                                "header.css",
                                "../../assets/logos/SkillSwap Interlocking Gradient Logo.png"
                            ];

    // path to replace
    const replacePath_arr = [
                            "../../shared/css/global.css",
                            "../../shared/components/header/header.css",
                            "../../shared/assets/logos/SkillSwap Interlocking Gradient Logo.png"
                        ];

    headerHtml = replacePaths(headerHtml, pathToReplace_arr, replacePath_arr);

    header.innerHTML = headerHtml;
}

addHeader();