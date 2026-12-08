export function replaceSubStrings(codeStr, toReplacePathArr, replaceByPathArr) {
    const len = toReplacePathArr.length;

    for(let i=0; i<len; i++) {
        codeStr = codeStr.replaceAll(toReplacePathArr[i], replaceByPathArr[i]);
    }

    return codeStr;
}
