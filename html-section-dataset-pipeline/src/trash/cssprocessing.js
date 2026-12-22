import css from "css";
import fs from "fs"
import { v4 as uuidv4 } from 'uuid';

export function cssProcessing(style) {
    var cssObj = css.parse(style);
    // console.log(JSON.stringify(cssObj["stylesheet"]["rules"]) );
    let newCssRules = cssObj["stylesheet"]["rules"].map((se, index) => {
        const rules = se.declarations.map((declaration) => {
            switch (declaration.property) {
                case "background-image":

                    // var mylabel = declaration.property.replaceAll("-", " ")
                    // mylabel[0].replace(mylabel[0], mylabel[0].toUpperCase());
                    // console.log(mylabel)
                    // console.log("workng")
                    const id = uuidv4();
                    return ({
                        type: 'button',
                        text: 'Set Image',
                        full: true, // Full width button
                        // command: editor => setImage(model, 'traitid1', editor),
                        label: declaration.property.replaceAll("-", " "), // The label you will see in Settings
                        name: id, // The name of the attribute/property to use on component
                        // value: '/themes/bingo/theme/images/slider/slider-bg-1.jpg', // The name of the attribute/property to use on component
                        traitid: id, // The name of the attribute/property to use on component
                        changeProp: 1,
                    });

                default: console.log("Traits : css property has not defined for this particular declaration")
            }
        })
        return rules;
    })

    return newCssRules;
}







































// let cssObj = css.parse(styleText);
// //    console.log(cssObj["stylesheet"]["rules"]);
// let newCssRules = cssObj["stylesheet"]["rules"].map((se, index) => {
//     if ( se["selectors"] && se["selectors"][0] === "body"){
//         // console.log(se);
//         se["selectors"] = [`${themeClass}.body`];
//         // console.log(se);
//         return se;
//     }
//     if ( se["selectors"] && se["selectors"][0] === "html"){
//         // console.log(se);
//         se["selectors"] = [`${themeClass}.html`];
//         // console.log(se);
//         return se;
//     }


//     if ( se["selectors"]){
//         // console.log(se);
//         se["selectors"] = [`${themeClass} ${se["selectors"][0]}`];
//         // console.log(se["selectors"]);
//     }



//     // console.log(se["selectors"]);
//     // let newSeArray = [".adf"];
//     // se["selectors"] = newSeArray;
//     return se;
// })
// cssObj["stylesheet"]["rules"] = newCssRules;
// if (!appStyles[config["parenttheme"]]){
//     appStyles[config["parenttheme"]] = []
// }
// appStyles[config["parenttheme"]].push(css.stringify(cssObj))