// import v4 from 'uuid';
import fs from "fs"
import cheerio from "cheerio"
import process from "process";
import { parse } from 'node-html-parser';


export function getfilteredsections(sections) {



    const separateSections = sections.filter((section) => {
        // const $ = cheerio.load(section.html);
        // console.log($(`${section.$section.tagName}`).attr("id"));

        if (
            section.$section.tagName === "slideshows" ||
            section.$section.tagName === "gallery"
        ) {
            return section;
        }
    })

    const mysections = sections.filter((section) => {
        if (
            section.$section.tagName !== "slideshows" ||
            section.$section.tagName !== "gallery"
            ) {
            return section;
        }
    })

    return { separateSections, mysections };
}
