import v4 from 'uuid';
import fs from "fs"
import cheerio from "cheerio"
import process from "process";
// import "./index-test.js"

function createDoc() {



    const html = fs.readFileSync("./bingo-main/theme/index.html", { encoding: 'utf8', flag: 'r' })
    // const html ="<a href = 'https://siteforfive.com'></a>"
    const $ = cheerio.load(html);


    var bodyChildrens = $("body").children();

    // clear the previous sections folder

    // to delete comments just use regular expression




    const section_html = $.html(bodyChildrens[0]);

    const new_section_html = section_html.replace(/<\!--.*?-->/g, "");
    console.log(new_section_html);
    // console.log(bodyChildrens[0]);
    // console.log($.html(bodyChildrens[0]));



    // It get applies to all the childrens and subchildrens as well.
    $("a").attr("href", "#")


    for (let index in $("body").children()) {
        // console.log($(bodyChildrens[index]).html());
        // create a file and write into it.
        if (!isNaN(index)) {
            //    console.log(bodyChildrens[index].name);
            if (bodyChildrens[index].name !== "script") {
                fs.writeFileSync(`./sections/section-${index}.html`, $.html($(bodyChildrens[index])));
            }
        }

        // break;
    }
    return document;
}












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

