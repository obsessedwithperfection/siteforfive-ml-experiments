import fs from "fs"
import createSections from "./createSections.js";
import { createDocument } from "./createDocument.js";
import process from "process";
import { execSync } from 'child_process';
import { isNotHttp } from "./checkHttp.js";
import { Builder, Browser, By, Key, until } from 'selenium-webdriver';


function createHtmlFiles(theme, my_sections) {
    process.setMaxListeners(100);

    var documents = [];

    let pwdPath = process.cwd();



    my_sections.map((section, index) => {
        const $document = createDocument(theme.html_path + "/index.html");



        $document("body").prepend(section.$section)
        
        $document("link").each((i, el) => {
            const style = $document(el).attr("href");
            if (style) {
                if (isNotHttp(style)) {
                    let source ="file://"+ `${pwdPath}/` + theme.html_path.slice(2,) + "/" + style;
                    $document(el).attr("href", source)
                }
            }
        });

        $document("script").remove();

        $document("img").each((i, el) => {
            const img = $document(el).attr("src");
            if (img) {
                if (isNotHttp(img)) {
                    let source = "file://"+`${pwdPath}/` + theme.html_path.slice(2,) + "/" + img;
                    $document(el).attr("src", source)
                }
            }
        });


        documents.push({ $document: $document, index: index });
    })



    const dataFolder = `./data`;


    documents.map((document, index) => {
        const document_html = document.$document.html();
        fs.writeFileSync(`${dataFolder}/${theme.name}-screenshot-${document.index}.html`, document_html);
    })
  

}


export default createHtmlFiles;
