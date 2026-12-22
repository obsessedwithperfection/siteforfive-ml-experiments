// import v4 from 'uuid';
import fs from "fs"
import cheerio from "cheerio"
import process from "process";
import { parse } from 'node-html-parser';
// import "./index-test.js"



// This variable is in global space which is not right I think.

let contained = [];
let themecomponents = [];

const iterate = (node) => {

    if (node.tagName && node.classList && node.tagName !== "SCRIPT") {

        // console.log(node.toString())

        const obj = {
            tagName: node.tagName,
            classes: node.classList.toString(),
            nodeType: node.nodeType,
        };
        if (!contained.includes(obj)) {
            themecomponents.push(node.toString());
            contained.push(obj);
        }
    }

    node.childNodes.map((el) => {

        iterate(el);
    })
}

export function getThemeComponents(sections) {

    contained = [];
    // try {
    const html = sections[sections.length - 1].html;
    const root = parse(html);

    iterate(root);
    // console.log(themecomponents);
    // fs.writeFileSync("./themecomponents.html", themecomponents.join("\n"));
    fs.writeFileSync("./themcomponents.json", JSON.stringify(contained));




    // var values = checkMultipleNodes(root);
    // while (values > 1) {
    //     const nodevalues = searchNode(root);
    //     deleteNode(root, nodevalues[0].parentNode)
    //     values = checkMultipleNodes(root);
    // }

    // sections[sections.length - 1].html = root.toString();

    // // console.log(root.toString())


    // } catch (err) {
    //     console.log(err);
    // }
    // return sections;
}
// export function getThemeComponents(theme, filename) {

//     contained = [];
//     // try {
//     const html_path = theme.html_path + "/" + filename;
//     const html = fs.readFileSync(html_path, { encoding: 'utf8', flag: 'r' })
//     const root = parse(html);
//     // console.log(root.toString())
//     // console.log(html);
//     const bodyNode = root.querySelector("body")
//     // console.log(bodyNode.classList.toString());

//     iterate(bodyNode);
//     // console.log(themecomponents);
//     fs.writeFileSync("./themecomponents.txt", themecomponents.join("\n"));



//     // var values = checkMultipleNodes(root);
//     // while (values > 1) {
//     //     const nodevalues = searchNode(root);
//     //     deleteNode(root, nodevalues[0].parentNode)
//     //     values = checkMultipleNodes(root);
//     // }

//     // sections[sections.length - 1].html = root.toString();

//     // // console.log(root.toString())


//     // } catch (err) {
//     //     console.log(err);
//     // }
//     // return sections;
// }
