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



    const children = $node.childNodes.filter((el) => {
        if (el.tagName !== "A") {
            return el;
        }
    })

    // This is the-  if (children.length === 1) reason why  
    // this code <p class="copyright-text mb-0">
    // Designed by <a href="#" target="_parent">Tooplate</a> //</p>
    // was not manipulating.

    if (children.length === 1) {
        // const $ = cheerio.load($node);
        if ($node.childNodes[0].nodeType === 3) {
            const mytext = $node.childNodes[0].rawText.toLowerCase()
            // console.log(mytext)
            if (mytext.includes("copyright") || mytext.includes("design") || mytext.includes("develop")) {
                // $node.children[0].data = `&copy; Copyright 2023. All rights reserved. Powered by <a href="https://siteforfive.com/">Siteforfive.com</a>`
                $node.set_content(`&copy; Copyright 2023. All rights reserved. Powered by <a href="https://siteforfive.com/">Siteforfive.com</a>`);
                // console.log("working")
                // console.log($.html("This is my copyright text .siteforfive.com"))
            }
        }
        // // const mytext = $.text()
    }

    // }

    $node.childNodes.map((el) => {
        // console.log(el.name);
        if (el.tagName && el.tagName !== "A") {
            iterate(el);
        }
    })
}



const checkMultipleNodes = ($node) => {

    var values = 0;

    $node.childNodes.map((el) => {
        if (el.nodeType === 3) {
            const mytext = el.rawText.toLowerCase()
            // console.log(mytext)
            if (mytext.includes("siteforfive.com")) {
                values = values + 1;
            }
        }
    })


    $node.childNodes.map((el) => {
        if (el.tagName) {
            const value = checkMultipleNodes(el);
            values = values + value
        }
    })

    return values;
}

const searchNode = ($node) => {

    let nodevalues = [];

    $node.childNodes.filter((el) => {
        if (el.tagName && el.tagName !== "A") {
            const elvalues = el.childNodes.filter((thisel) => {
                if (thisel.nodeType === 3) {
                    const mytext = thisel.rawText.toLowerCase()
                    if (mytext.includes("copyright") || mytext.includes("design") || mytext.includes("develop")) {
                        // console.log(el)
                        // el.remove();
                        return el;
                        // break;
                    }
                }
            })
            if (elvalues.length > 0) {
                nodevalues.push(...elvalues);
            }

            nodevalues.push(...searchNode(el));
        }
    })

    return nodevalues;

    // console.log(nodevalue);

}

const deleteNode = ($node, checknode) => {


    if ($node === checknode) {
        $node.remove();
    }


    $node.childNodes.map((el) => {
        // console.log(el.name);
        if (el.tagName) {
            deleteNode(el, checknode);
        }
    })
}




export function checkcopyrightsection(sections) {
    try {
        // last section
        // console.log(sections[sections.length - 1].html)
        // const $ = cheerio.load(sections[sections.length - 1].html);
        // console.log($("div"));
        const html = sections[sections.length - 1].html;
        const root = parse(html);
        // console.log(root.toString())
        iterate(root);

        // why are we checking multiplenodes.
        var values = checkMultipleNodes(root);
        while (values > 1) {
            const nodevalues = searchNode(root);
            deleteNode(root, nodevalues[0].parentNode)
            values = checkMultipleNodes(root);
        }

        sections[sections.length - 1].html = root.toString();

        // console.log(root.toString())


    } catch { }
    return sections;
}
