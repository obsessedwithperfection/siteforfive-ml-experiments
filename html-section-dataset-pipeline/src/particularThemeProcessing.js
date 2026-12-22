
import fs from "fs"
import createSections from "./createSections.js";
import { checkcopyrightsection } from './checkcopyrightsection-working.js';
import path from 'path';
import { parse } from 'node-html-parser';
import createTemplateHtmlFiles from './createTemplateHtmlFiles.js';
import createHtmlFiles from "./createHtmlFiles.js";
import createScreenshots from "./createScreenshots.js";




function sanitizeHtml(html) {
    var newHtml = "";
    for (let char of html) {
        if (char !== " ") {
            if (char !== "\n") {
                newHtml = newHtml + char;
            }
        }
    }

    return newHtml;

}

function contains(sections, test_section) {
    const test_section_html = sanitizeHtml(test_section.html);
    for (let section of sections) {
        const section_html = sanitizeHtml(section.html);
        if (section_html === test_section_html) {
            return true
        }
    }
    return false
}

function sanitizeSections(my_sections) {
    var new_sections = [];
    my_sections.map((section) => {
        if (!contains(new_sections, section)) {
            new_sections.push(section);
        }
    })
    return new_sections;
}

function filterFeaturedSections(my_sections, theme) {
    const new_sections = my_sections.filter((section) => {
        const testArr = JSON.parse(fs.readFileSync(theme.path + "/test.json", { encoding: 'utf8', flag: 'r' }))
        const root = parse(section.html);
        const uniqueid = root.firstChild.getAttribute("uniqueid");
        const found = testArr.find((obj) => {
            if (obj.uniqueid === uniqueid) {
                return true;
            }
        })

        if (found === undefined) {
            return section;
        }
    })

    return new_sections;
}

const particularThemeProcessing = async (theme) => {


    let my_matrix = {};


    let my_sections = [];
    fs.readdirSync(theme.html_path, { withFileTypes: true })
        .filter(dirent => dirent.isFile())
        .filter(dirent => path.extname(dirent.name) === ".html")
        .map(dirent => dirent.name)
        .map((filename, index) => {
            const templateHtmlFilesFolder = `${theme.path}/templateHtmlFiles`;
            fs.rmSync(templateHtmlFilesFolder, { recursive: true, force: true });
            fs.mkdirSync(templateHtmlFilesFolder, true);
            const filepath = `${templateHtmlFilesFolder}/${filename}`


            createTemplateHtmlFiles(filepath, theme, filename)



            let sections = createSections(theme.source, theme, filename);
            sections = checkcopyrightsection(sections);

            my_matrix[filename] = sections


            my_sections.push(...sections);
            return filename;
        })
        .map((filename) => {
            my_sections = sanitizeSections(my_sections);
            return filename;
        })
        .map((filename) => {
            my_matrix[filename] = my_matrix[filename].map((section) => {
                let found = 10000;
                my_sections.find((mysection, index) => {
                    if (sanitizeHtml(mysection.html) === sanitizeHtml(section.html)) {
                        found = index;
                        return;
                    }
                })

                if (found === 10000) {
                    const testArr = JSON.parse(fs.readFileSync(theme.path + "/test.json", { encoding: 'utf8', flag: 'r' }))
                    const root = parse(section.html);
                    const uniqueid = root.firstChild.getAttribute("uniqueid");
                    const obj = testArr.find((obj) => {
                        if (obj.uniqueid === uniqueid) {
                            return true;
                        }
                    })

                    found = obj;

                }


                return found;
            })

            my_matrix[filename] = my_matrix[filename].filter((value) => {
                if (value !== 10000) {
                    return true;
                }
            })

        })

   
    createHtmlFiles(theme, my_sections)
    createScreenshots();
}


export default particularThemeProcessing;

