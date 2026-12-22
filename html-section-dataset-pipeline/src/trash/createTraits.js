import { v4 as uuidv4 } from 'uuid';
import fs from "fs"
import cheerio from "cheerio"
import process from "process";
import { parse } from 'node-html-parser';
import { cssProcessing } from './cssprocessing.js';
// import "./index-test.js"



const iterate = (node, section) => {


    // console.log(node);
    try {
        if (node.getAttribute("style")) {
            const style = `style {${node.getAttribute("style")}}`;
            const traits = cssProcessing(style)

            // fix it
            // right now assuming that only an array with one object will come but I have to write the code for multiple styles.
            // for example {width : 100px; height : 400px;}
            // console.log(traits[0]);
            section.traits.push(...traits[0]);
            node.setAttribute("traitid", traits[0][0].traitid)
            node.removeAttribute("style")
        }
    } catch { }


    node.childNodes.map((el) => {
        // console.log(el.name);
        // if (el.name) {
        iterate(el, section);
        // }
    })
}



export function createTraits(sections) {
    try {
        // last section
        // console.log(sections[sections.length - 1].html)
        // const $ = cheerio.load(sections[sections.length - 1].html);
        // console.log($("div"));

        const newsections = sections.map((section) => {
            let $section = section.$section;
            const $ = cheerio.load($section);
            if ($(".hero-slider").html()) {
                // console.log($.html())
                const root = parse(section.html);
                iterate(root, section);
                section.html = root.toString();
                // console.log(section);
                // console.log(root.toString())
            }
            return section;
        })

        // console.log(newsections)
        return newsections;

    } catch { }
}
