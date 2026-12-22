// import v4 from 'uuid';
import fs from "fs"
import cheerio from "cheerio"
import process from "process";
import { parse } from 'node-html-parser';
// import "./index-test.js"



const iterate = ($node) => {

    // if ($node.name === "h6") {
    // console.log($node.name);
    // tag containing only text contains only 1 children. It means it is a leaf tag.

    $node.children = $node.children.filter((el) => {
        if (el.name !== "a") {
            return el;
        }
    })

    if ($node.children.length === 1) {
        // console.log()
        // const $ = cheerio.load($node);
        const mytext = $node.children[0].data.toLowerCase()
        // const mytext = $.text()
        if (mytext.includes("copyright") || mytext.includes("design") || mytext.includes("develop")) {
            $node.children[0].data = `&copy; Copyright 2023. All rights reserved. Powered by <a href="https://siteforfive.com/">Siteforfive.com</a>`
            // console.log("working")
            // console.log($.html("This is my copyright text .siteforfive.com"))
        }
    }

    // }

    $node.children.map((el) => {
        // console.log(el.name);
        if (el.name && el.name !== "a") {
            iterate(el);
        }
    })
}



const checkMultipleNodes = () => [

]


export function checkcopyrightsection(sections) {
    try {
        // last section
        // console.log(sections[sections.length - 1].html)
        // const $ = cheerio.load(sections[sections.length - 1].html);
        // console.log($("div"));
        let $section = sections[sections.length - 1].$section;
        iterate($section);
        const $ = cheerio.load($section);
        console.log($.html())


    } catch { }
}
