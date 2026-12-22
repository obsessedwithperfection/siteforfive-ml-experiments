// import config from "./views/yingchen/config.js"
// import blocks from `./views/yingchen/blocks/index.js`
// import documents from "./views/yingchen/documents/index.js"
// import app from "./renderApp.js"
import fs from "fs"
// import v4 from 'uuid';
import createSections from "./createSections.js";
import { createDocument } from "./createDocument.js";
import process from "process";
import path from 'path';
import { execSync } from 'child_process';
import { isNotHttp } from "./checkHttp.js";
import { Builder, Browser, By, Key, until } from 'selenium-webdriver';


function createScreenshots() {
    // This process must be here otherwise process.cwd() won't work.
    process.setMaxListeners(100);

    var documents = [];

    let pwdPath = process.cwd();

    fs.readdirSync("./data", { withFileTypes: true })
        .filter(dirent => dirent.isFile())
        .filter(dirent => path.extname(dirent.name) === ".html")
        .map(dirent => dirent.name)
        .map((filename, index) => {
            const filepath = `./data/${filename}`
            const html = fs.readFileSync(filepath, { encoding: 'utf8', flag: 'r' })

        })
}


export default createScreenshots;
