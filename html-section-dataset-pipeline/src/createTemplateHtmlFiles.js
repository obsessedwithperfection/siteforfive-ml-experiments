
import fs from "fs"
import cheerio from "cheerio"
import process from "process";
// import "./index-test.js"
import "./createDocument.js"
import { parse } from 'node-html-parser';
import { isNotHttp } from './checkHttp.js';


const createTemplateHtmlFiles = (filepath, theme, filename) => {

    const html_path = theme.html_path + "/" + filename;
    const html = fs.readFileSync(html_path, { encoding: 'utf8', flag: 'r' })

     // Load the HTML
     const $ = cheerio.load(html);

   


    const root = parse($.html());

    root.querySelector("title").set_content("title")

    const headNode = root.querySelector("head");

    headNode.querySelectorAll("meta").map((node) => {
        const name = node.getAttribute("name");
        if (name === "description" || name === "author" || name === "generator") {
            node.remove();
        }
    })


    headNode.querySelectorAll("link").map((node) => {
        const rel = node.getAttribute("rel");
        if (rel.includes("icon")) {
            node.remove();
        }
        const href = node.getAttribute("href");
        if (href) {
            if (isNotHttp(href)) {
                // console.log(theme.html_path +"/"+ style)
                let source = "/" + `themes/${theme.name}/${theme.asset_path}${href}`;
                node.setAttribute("href", source)
            }
        }
    })



  


    const bodyNode = root.querySelector("body");
    bodyNode.querySelectorAll("a").map((node) => {
        node.setAttribute("href", "#");
    })


    bodyNode.querySelectorAll("source").map((node) => {
        const src = node.getAttribute("src");
        if (src) {
            if (isNotHttp(src)) {
                let source = "/" + `themes/${theme.name}/${theme.asset_path}${src}`;
                node.setAttribute("src", source)
            }
        }
    })

    bodyNode.querySelectorAll("img").map((node) => {
        const src = node.getAttribute("src");
        if (src) {
            if (isNotHttp(src)) {
                let source = "/" + `themes/${theme.name}/${theme.asset_path}${src}`;
                node.setAttribute("src", source)
            }
        }
    })



    bodyNode.querySelectorAll("script").map((node) => {
        const src = node.getAttribute("src");
        if (src) {
            if (isNotHttp(src)) {
                let source = "/" + `themes/${theme.name}/${theme.asset_path}${src}`;
                node.setAttribute("src", source)
            }
        }
    })



    fs.writeFileSync(filepath, root.toString());
}

export default createTemplateHtmlFiles;












// Waste
// const iterate = (element) => {

//     console.log(element);

//     if (element.type === "comment") {
//         console.log("yes")
//         element.remove();
//     }

//     if ($(element).children()) {
//         for (const childElement of $(element).children()) {
//             iterate(childElement);
//         }
//     }
// }

// iterate(bodyChildrens[0])
// console.log(bodyChildrens[0]);
// console.log($.html(bodyChildrens[0]));

