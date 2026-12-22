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
import inlineCss from 'inline-css';


function saveInline(theme, my_sections) {

    const cssPath = `${theme.path}/${theme.asset_path}/assets/css/style.css`
    let csscontent = "";
    // try{
    csscontent = fs.readFileSync(cssPath, { encoding: 'utf8', flag: 'r' });
    // }catch{

    // }



    var options = {
        url: "./",
        extraCss: csscontent,
    };
    my_sections.map((section, index) => {
        inlineCss(section.html, options)
            .then(function (html) {
                const root = parse(html);
                const htmlNode = root.querySelector("html");
                const bodyNode = root.querySelector("body");
                const firstChild = bodyNode.firstChild;


                let arrs = [];
                htmlNode.getAttribute("style").split(";").map((property) => {
                    arrs.push(property);
                })
                bodyNode.getAttribute("style").split(";").map((property) => {

                    // property is not like border, font-size etc.
                    // It is like border : 0, font-size : 12px etc.

                    if (arrs.includes(property)) {
                        arrs.push(property);
                    }
                })
                firstChild.getAttribute("style").split(";").map((property) => {
                    if (arrs.includes(property)) {
                        arrs.push(property);
                    }
                })

                arrs = arrs.filter((property) => {
                    if (property.trim() !== "") {
                        return property;
                    }
                })

                firstChild.setAttribute("style", arrs.join(";") + ";")


                root.querySelectorAll("*").forEach(element => {
                    element.removeAttribute("class")
                    element.removeAttribute("id")
                });



                // Here I am gonna save the html.
                fs.writeFileSync("./testHtmls/section-" + index + ".html", firstChild.toString());
            });

    })

}


export default saveInline;
