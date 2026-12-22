// import config from "./views/yingchen/config.js"
// import blocks from `./views/yingchen/blocks/index.js`
// import documents from "./views/yingchen/documents/index.js"
// import app from "./renderApp.js"
import fs from "fs"
// import v4 from 'uuid';
import cheerio from "cheerio";
import { parse } from 'node-html-parser';


function getNodeContactFormInput() {
    // console.log(source)
    const html_path = "./contact-form-input.html";
    const html = fs.readFileSync(html_path, { encoding: 'utf8', flag: 'r' })
    const $ = cheerio.load(html);
    const root = parse($.html());
    const formNode = root.querySelector("form");
    return formNode;

}

function getNodeContactForm(newForm) {
    // console.log(source)
    const html_path = "./contact-form.html";
    const html = fs.readFileSync(html_path, { encoding: 'utf8', flag: 'r' })
    const $ = cheerio.load(html);
    const root = parse($.html());
    const formNode = root.querySelector("form");
    const formClass = formNode.getAttribute("class");
    newForm.setAttribute("class", formClass);
    newForm.setAttribute("method", "POST");
    newForm.setAttribute("action", "#");
    newForm.setAttribute("role", "form");
    formNode.replaceWith(newForm);
    return root.toString();

}


function replacingContactFormTesting() {

    const contactFormNodeInput = getNodeContactFormInput();
    const html = getNodeContactForm(contactFormNodeInput);

    fs.writeFileSync("./contact-form-output.html", html);





    // class on the form must also be considered.
    // const inputClass = formNode.querySelector("input").getAttribute("class");
    // const textAreaClass = formNode.querySelector("textarea").getAttribute("class");





}


export default replacingContactFormTesting;



// let inputObj = {};

// // what if input tag is not present.
// const inputClasses = formNode.querySelectorAll("input").map((node) => {
//     const classValue = node.getAttribute("class");
//     if (inputObj[classValue]){
//         inputObj[classValue] = inputObj[classValue] + 1
//     }else {
//         inputObj[classValue] = 1
//     }
//     return classValue;
// })

// console.log(inputClasses.length)
// console.log(inputObj)

// Object.keys(inputObj).forEach(key => {
//     inputObj[key]
// });



// let textAreaObj = {};

// // what if textarea is not present.   
// const textAreaClasses =  formNode.querySelectorAll("textarea").map((node) => {
//     const classValue = node.getAttribute("class");
//     if (textAreaObj[classValue]){
//         textAreaObj[classValue] = textAreaObj[classValue] + 1
//     }else {
//         textAreaObj[classValue] = 1
//     }
//     return classValue;
// })

// console.log(textAreaClasses.length)
// console.log(textAreaObj)
