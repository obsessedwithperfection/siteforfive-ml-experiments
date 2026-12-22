import fs from "fs"
import cheerio from "cheerio"
import { isNotHttp } from './checkHttp.js';



export function createDocument(index_path) {


    const html = fs.readFileSync(index_path, { encoding: 'utf8', flag: 'r' })
    const $ = cheerio.load(html);

   
    var bodyChildrens = $("body").children();


    // It get applies to all the childrens and subchildrens as well.
    $("a").attr("href", "#")


    for (let index in bodyChildrens) {
        // console.log(bodyChildrens[2])
        // break;
        // console.log($(bodyChildrens[index]).html());
        // create a file and write into it.
        // isNaN = is Not a Number
        const isNumber = !isNaN(index);
        if (isNumber) {
            if (bodyChildrens[index].name !== "script") {
                $('body').find($(bodyChildrens[index])).remove()
            }
        }
    }
    const result = $.html().replace(/(?=<!--)([\s\S]*?)-->/g, "");
    const document_html = result.replace(/^\s*$(?:\r\n?|\n)/gm, "");
    const $document = cheerio.load(document_html);
    return $document;
}





export function saveDocument(theme, matrix) {
    const $document = createDocument(theme.html_path + "/index.html");


    $document("title").html("title");

    $document("meta").each((i, el) => {
        const name = $document(el).attr("name");
        if (name === "description" || name === "author" || name === "generator") {
            $document(el).remove();
        }
    });

    let stylesources = [];
    $document("link").each((i, el) => {
        const rel = $document(el).attr("rel");
        if (rel.includes("icon")) {
            $document(el).remove();
        }

        const href = $document(el).attr("href");

        // Let's say if we don't have an attribute href, src
        if (href) {
            if (isNotHttp(href)) {
                let source = "file:///" + `themes/${theme.name}/${theme.asset_path}${href}`;
                stylesources.push(source);
                $document(el).attr("href", source)
            }

            if (href.includes("bootstrap") && href.includes(".css")) {
                $document(el).after(`\n    <link href="/public/css/mdb-buttons.css" rel="stylesheet">\n`);
            }
           
        }


    });

    $document('head').append('<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">');


    let scriptsources = [];
    $document("script").each((i, el) => {
        const src = $document(el).attr("src");
        if (src) {
            if (isNotHttp(src)) {
                let source = "file:///" + `themes/${theme.name}/${theme.asset_path}${src}`;
                scriptsources.push(source);
                $document(el).attr("src", source)
            }
        }
    });

    let allsources = []
    allsources.push(...stylesources)
    allsources.push("****************************************************************")
    allsources.push(...scriptsources)




    const document_json = {

        "name": theme.name,
        "color": "#28ABE3",
        hbs: $document.html(),
        "theme": theme.name,
        "matrix": matrix,
    };


    const dataFolder = `./data/${theme.name}`
    // writing scriptsources file
    fs.rmSync(`./dependenciesscripts/${theme.name}`, { recursive: true, force: true });
    fs.mkdirSync(`./dependenciesscripts/${theme.name}`);
    fs.writeFileSync(`./dependenciesscripts/${theme.name}/stylesandscripts.txt`, allsources.join("\n"));
    fs.writeFileSync(`${dataFolder}/document.json`, JSON.stringify(document_json));

}


