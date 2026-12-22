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


function checkForBootstrap(theme, my_sections) {



    const $document = createDocument(theme.html_path + "/index.html");


    // console.log($document("link"))


    // https://stackoverflow.com/questions/61555654/cheerio-how-to-get-all-tags-under-a-grandparent


    var containBootstrap = false;
    $document("link").each((i, el) => {
        const style = $document(el).attr("href");
        // console.log(theme.html_path +"/"+ style)
        if (style) {
            // console.log(style);
            if (style.includes("bootstrap")) {
                containBootstrap = true;
            }

        }
    });



    return containBootstrap ? true : false


    // fix it
    // for future check it for multiple css files.

    // const containTailwind = $document("link").find((i, el) => {
    //     const style = $document(el).attr("href");
    //     // console.log(theme.html_path +"/"+ style)
    //     if (style) {
    //         if (style.includes("bootstrap")) {
    //             return true;
    //         }
    //     }
    // });

    // If It does not contains the bootstrap the immidiately return false;
    // If It contains the boostrap then check that other css libraries should not be present.
    // if (!containBootstrap) {
    //     return false;
    // } else {
    //     if (containTailwind) {
    //         return false
    //     } else {
    //         return true
    //     }
    // }




}


export default checkForBootstrap;
