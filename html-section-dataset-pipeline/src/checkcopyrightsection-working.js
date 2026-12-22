import fs from "fs"
import cheerio from "cheerio"
import process from "process";
import { parse } from 'node-html-parser';



const iterate = (root) => {

    root.querySelectorAll("*").forEach(el => {
        // el.childNodes = el.childNodes.map((node) => {
        //     if (node.nodeType === 3) {
        //         console.log(el.tagName);
        //     }
        // })
        // console.log(el);
    });


}



const checkMultipleNodes = ($node) => {

    var values = 0;

    $node.childNodes.map((el) => {
        if (el.nodeType === 3) {
            const mytext = el.rawText.toLowerCase()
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
                        return el;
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


}

const deleteNode = ($node, checknode) => {


    if ($node === checknode) {
        $node.remove();
    }


    $node.childNodes.map((el) => {
        if (el.tagName) {
            deleteNode(el, checknode);
        }
    })
}




export function checkcopyrightsection(sections) {
    try {
        const html = sections[sections.length - 1].html;
        const root = parse(html);
        iterate(root);


    } catch { }
    return sections;
}
