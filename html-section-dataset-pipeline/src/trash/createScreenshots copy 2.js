// import config from "./views/yingchen/config.js"
// import blocks from `./views/yingchen/blocks/index.js`
// import documents from "./views/yingchen/documents/index.js"
// import app from "./renderApp.js"
import fs from "fs"
// import v4 from 'uuid';
import createSections from "../createSections.js";
import { createDocument } from "./createDocument.js";
import process from "process";
import { execSync } from 'child_process';
import { isNotHttp } from "./checkHttp.js";
import { Builder, Browser, By, Key, until } from 'selenium-webdriver';


function createScreenshots(theme, my_sections) {

    var documents = [];

    let pwdPath = process.cwd();



    my_sections.map((section, index) => {
        // console.log($section.)
        const $document = createDocument(theme.html_path + "/index.html");

        // I can here change the image src , styles and scripts.
        // The curren time is the themes/themefisher and I need to choose the path according to it.
        // one document at a time is being processed.


        $document("body").prepend(section.$section)
        // https://stackoverflow.com/questions/61555654/cheerio-how-to-get-all-tags-under-a-grandparent
        $document("link").each((i, el) => {
            const style = $document(el).attr("href");
            // console.log(theme.html_path +"/"+ style)
            if (style) {
                if (isNotHttp(style)) {
                    let source = `${pwdPath}/` + theme.html_path.slice(2,) + "/" + style;
                    $document(el).attr("href", source)
                }
            }
        });

        $document("script").each((i, el) => {
            const src = $document(el).attr("src");
            if (src) {
                if (isNotHttp(src)) {
                    // console.log(theme.html_path +"/"+ style)
                    let source = `${pwdPath}/` + theme.html_path.slice(2,) + "/" + src;
                    $document(el).attr("src", source)
                }
            }
        });

        $document("img").each((i, el) => {
            const img = $document(el).attr("src");
            if (img) {
                if (isNotHttp(img)) {
                    let source = `${pwdPath}/` + theme.html_path.slice(2,) + "/" + img;
                    $document(el).attr("src", source)
                }
            }
        });
        // console.log($);


        documents.push({ $document: $document, index: index });
    })

    // // console.log(documents[0].html())

    // // I need to work on the path for the images.

    const screenShotsHtmlFolder = `${theme.html_path}/screenshotsHtml`;
    fs.rmSync(screenShotsHtmlFolder, { recursive: true, force: true });
    fs.mkdirSync(screenShotsHtmlFolder, true);

    documents.map((document, index) => {
        const document_html = document.$document.html();
        // console.log(document_html);
        fs.writeFileSync(`${screenShotsHtmlFolder}/screenshot-${document.index}.html`, document_html);
    })


    // let pwdPath = process.cwd();
    // let images_path = `${pwdPath}/screenshotsHtml`
    // console.log(images_path);
    // # foldername = "../screenshotsHtml"
    // # for filename in os.listdir(foldername):
    // #     filepath = "%s/%s" % (foldername, filename)
    // #     # print(filepath)
    // #     break

}


export default createScreenshots;
