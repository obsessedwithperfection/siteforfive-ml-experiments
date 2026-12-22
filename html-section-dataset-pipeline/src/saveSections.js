import { parse } from 'node-html-parser';
import { v4 } from 'uuid';
import fs from "fs"
import cheerio from "cheerio"

function saveSections(theme, my_sections) {



    // const section = my_sections[0]

    //         const block = {
    //         name: `section-${0}`,
    //         previewImageUrl: ``,
    //         hbs: section.html,
    //         uuid: v4(),
    //         theme: "bingo",
    //         parenttheme: "bingo",
    //         category: "header",
    //         defaultData: {},
    //         config: {}
    //     }
    //     fs.writeFileSync(`./blocks/block-${section.index}.json`, JSON.stringify(block));

    // make components.json files
    const components = my_sections.map((section, index) => {



        // $("img").each((i, el) => {
        //     const src = $(el).attr("src");
        //     // console.log(theme.html_path +"/"+ style)
        //     // console.log("src")
        //     let source = `themes/${theme.name}/${theme.asset_path}/${src}`;
        //     // console.log(source)
        //     $(el).attr("src", source)
        // });


        const block = {
            // name: `section-${section.index}`,
            // first take this data to the server and see the relative webaddress then change the previewImageUrl
            type: null,
            name: `section-${index}`,
            previewImageUrl: "/" + `themes/${theme.name}${theme.asset_path}/screenshots/screenshot-${index}.html.png`,
            hbs: section.html,
            uuid: v4(),
            theme: theme.name,
            parenttheme: theme.name,
            category: section.category,
            defaultData: {},
            config: {},
            traits: section.traits
        }

        return block;
    })


    //     const separatecomponents = separateSections.map((section, index) => {



    //         // $("img").each((i, el) => {
    //         //     const src = $(el).attr("src");
    //         //     // console.log(theme.html_path +"/"+ style)
    //         //     // console.log("src")
    //         //     let source = `themes/${theme.name}/${theme.asset_path}/${src}`;
    //         //     // console.log(source)
    //         //     $(el).attr("src", source)
    //         // });

    //         const $ = cheerio.load(section.html);

    //         const block = {
    //             // name: `section-${section.index}`,
    //             // first take this data to the server and see the relative webaddress then change the previewImageUrl
    //             type : section.$section.tagName,
    //             name: $(`${section.$section.tagName}`).attr("id"),
    //             previewImageUrl: null,
    //             hbs: section.html,
    //             uuid: v4(),
    //             theme: theme.name,
    //             parenttheme: theme.name,
    //             category: section.$section.tagName,
    //             defaultData: {},
    //             config: {},
    //             traits: section.traits
    //         }

    //         return block;
    //     })
    // components.push(...separatecomponents)
    const dataFolder = `./data/${theme.name}`
    fs.writeFileSync(`${dataFolder}/components.json`, JSON.stringify(components));


}

export default saveSections;