
// import fs from "fs"
// import cheerio from "cheerio"
// import process from "process";
// // import "./index-test.js"
// import "./createDocument.js"
// import { parse } from 'node-html-parser';
// import { isNotHttp } from './checkHttp.js';


// const processSection = (theme, my_sections, $, $section) => {
//     var section_html = $.html($section);
//     section_html = section_html.replace(/<\!--.*?-->/g, "");
//     // push the index with section to make sure that images match with the section and also to name the json config
//     // sections.push



//     const root = parse(section_html);

//     root.querySelectorAll("img").map((el) => {
//         const src = el.getAttribute("src");
//         if (isNotHttp(src)) {
//             let source = "/" + `themes/${theme.name}/${theme.asset_path}/${src}`;
//             el.setAttribute("src", source)
//         }
//     })

//     var category = "others";


//     if (root.querySelector("nav")) {
//         category = "nav";
//     }

//     // This if statement checks if the previous section is header or not
//     // my_sections.length-1 is the last entry
//     try {
//         const checkroot = parse(my_sections[my_sections.length - 1].html);
//         if (checkroot.querySelector("nav")) {
//             category = "header";
//         }
//     } catch { }



//     return ({
//         $section: $section,
//         html: root.toString(),
//         category: category,
//         traits: []
//     });
// }

// const createSections = (source, theme, filename) => {

//     // console.log(source)
//     const html_path =  theme.html_path + "/" + filename;
//     const html = fs.readFileSync(html_path, { encoding: 'utf8', flag: 'r' })
//     // const html ="<a href = 'https://siteforfive.com'></a>"
//     const $ = cheerio.load(html);





//     var bodyChildrens = $("body").children();
//     var mainChildrens = $("main").children();
//     $("main").children();

//     // clear the previous sections folder

//     // to delete comments just use regular expression




//     // const section_html = $.html(bodyChildrens[0]);

//     // const new_section_html = section_html.replace(/<\!--.*?-->/g, "");
//     // console.log(new_section_html);
//     // console.log(bodyChildrens[0]);
//     // console.log($.html(bodyChildrens[0]));



//     // It get applies to all the childrens and subchildrens as well.
//     $("a").attr("href", "#")



//     var sections = [];



//     for (let index in $("body").children()) {
//         // console.log($(bodyChildrens[index]).html());
//         // create a file and write into it.
//         if (!isNaN(index)) {
//             //    console.log(bodyChildrens[index].name);
//             if (bodyChildrens[index].name !== "script") {
//                 if (source === "tooplate") {
//                     if (bodyChildrens[index].name !== "main") {
//                         sections.push( processSection(theme, sections,$, bodyChildrens[index]))
//                     }
//                 } else {
//                     sections.push(processSection(theme, sections, $, bodyChildrens[index]))
//                 }
//                 // fs.writeFileSync(`./sections/section-${index}.html`,section_html );
//             }
//         }

//         // break;
//     }

//     // if (false) {



//     if (source === "tooplate") {

//         for (let index in $("main").children()) {
//             // console.log($(bodyChildrens[index]).html());
//             // create a file and write into it.
//             if (!isNaN(index)) {
//                 //    console.log(bodyChildrens[index].name);
//                 sections.push(processSection(theme, sections, $, mainChildrens[index]))
//                 // fs.writeFileSync(`./sections/section-${index}.html`,section_html );
//             }

//             // break;
//         }
//     }




//     return sections;

// }

// export default createSections;

// // console.log($.html())











// // Waste
// // const iterate = (element) => {

// //     console.log(element);

// //     if (element.type === "comment") {
// //         console.log("yes")
// //         element.remove();
// //     }

// //     if ($(element).children()) {
// //         for (const childElement of $(element).children()) {
// //             iterate(childElement);
// //         }
// //     }
// // }

// // iterate(bodyChildrens[0])
// // console.log(bodyChildrens[0]);
// // console.log($.html(bodyChildrens[0]));

