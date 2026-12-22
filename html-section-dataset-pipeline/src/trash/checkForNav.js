// import config from "./views/yingchen/config.js"
// import blocks from `./views/yingchen/blocks/index.js`
// import documents from "./views/yingchen/documents/index.js"
// import app from "./renderApp.js"
import fs from "fs"
// import v4 from 'uuid';
import createSections from "./createSections.js";
import { createDocument } from "./createDocument.js";
import process from "process";
import { execSync } from 'child_process';
import { isNotHttp } from "./checkHttp.js";
import { parse } from 'node-html-parser';

function checkForNav(theme, my_sections) {


    const value = my_sections.find((section, index) => {
        // console.log(section.html)
        const root = parse(section.html);
        if (root.querySelector("nav")) {
            return true;
        }
    })

    return value ? true : false
}


export default checkForNav;
