
import fs from "fs"
import cheerio from "cheerio"
import process from "process";
import "./createDocument.js"
import { parse } from 'node-html-parser';
import { isNotHttp } from './checkHttp.js';


const processSection = (theme, my_sections, $, $section) => {
    var section_html = $.html($section);
    section_html = section_html.replace(/<\!--.*?-->/g, "");



    const root = parse(section_html);

    root.querySelectorAll("img").map((el) => {
        const src = el.getAttribute("src");
        if (isNotHttp(src)) {
            let source = "file:///" + `themes/${theme.name}/${theme.asset_path}/${src}`;
            el.setAttribute("src", source)
        }
    })

    var category = "others";


    if (root.querySelector("form")) {
        category = "form";
    }




    return ({
        $section: $section,
        html: root.toString(),
        category: category,
        traits: []
    });
}

const createSections = (source, theme, filename) => {
    const html_path = theme.html_path + "/" + filename;
    const html = fs.readFileSync(html_path, { encoding: 'utf8', flag: 'r' })
    const $ = cheerio.load(html);





    $("main").replaceWith($("main").children())
    var bodyChildrens = $("body").children();
    $("a").attr("href", "#")

    var sections = [];

    for (let index in $("body").children()) {
        if (!isNaN(index)) {
            if (bodyChildrens[index].name !== "script") {
                sections.push(processSection(theme, sections, $, bodyChildrens[index]))
            }
        }
    }

    return sections;

}

export default createSections;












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

