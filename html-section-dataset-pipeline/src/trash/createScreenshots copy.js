// import config from "./views/yingchen/config.js"
// import blocks from `./views/yingchen/blocks/index.js`
// import documents from "./views/yingchen/documents/index.js"
// import app from "./renderApp.js"
import fs from "fs"
// import v4 from 'uuid';
import createSections from "./createSections.js";
import { createDocument } from "./createDocument.js";
import process from "process";
import { execSync } from 'child_process';
import { isNotHttp } from "./checkHttp.js";
import { Builder, Browser, By, Key, until } from 'selenium-webdriver';


async function createScreenshots(theme, my_sections) {
    process.setMaxListeners(100);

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
        // 
        $document("script").remove();
        // $document("script").each((i, el) => {
        //     const src = $document(el).attr("src");
        //     if (src) {
        //         if (isNotHttp(src)) {
        //             // console.log(theme.html_path +"/"+ style)
        //             let source = `${pwdPath}/` + theme.html_path.slice(2,) + "/" + src;
        //             $document(el).attr("src", source)
        //         }
        //     }
        // });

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

    const screenshotsFolder = `${theme.html_path}/screenshots`;
    fs.rmSync(screenshotsFolder, { recursive: true, force: true });
    fs.mkdirSync(screenshotsFolder, true);

    await Promise.all(fs.readdirSync(screenShotsHtmlFolder, { withFileTypes: true })
        .filter(dirent => dirent.isFile())
        .map(dirent => dirent.name)
        .map(async filename => {
            const filepath = `${screenShotsHtmlFolder}/${filename}`
            // console.log(images_path)
            // console.log(filepath)

            // console.log(filepath.slice(2));
            // console.log(`file:///mnt/74E0686FE068398E/nodejs/siteforfive-html-files/${filepath.slice(2)}`)

            await processWindow(screenshotsFolder, filepath, filename);




            // let stdout = execSync(`google-chrome --headless --disable-gpu --window-size=1380,900 --screenshot=${screenshotsFolder}/${filename}.png ${filepath}`);


            const myfolder = `${pwdPath}/` + screenshotsFolder.slice(2,)
            const mypath = `${pwdPath}/` + filepath.slice(2,)
            // // console.log(myfolder);
            // // console.log(mypath);

            // let stdout = execSync(`python3 ./imgkit/main.py ${myfolder}/${filename}.png ${mypath}`);
            // console.log(stdout.toString());
            // fix it
            // catch the stdout

        })
    )

    fs.rmSync(screenShotsHtmlFolder, { recursive: true, force: true });
    // remove imagesHtml folder

    // resize the image to smaller size.


}

// selenium javascript documentation
// https://www.selenium.dev/selenium/docs/api/javascript/index.html

async function processWindow(screenshotsFolder, filepath, filename) {

    return new Promise(async function (resolve, reject) {

        let driver = await new Builder().forBrowser(Browser.CHROME).build();
        driver.manage().window().maximize()
        try {
            await driver.get(`file:///mnt/74E0686FE068398E/nodejs/siteforfive-html-files/${filepath.slice(2)}`);
            // await driver.get(`file:///mnt/74E0686FE068398E/nodejs/selenium/screenshottest/index.html`);
            await driver.takeScreenshot().then((img, err) => {
                fs.writeFileSync(`${screenshotsFolder}/${filename}.png`, img, "base64", function (err) {
                    console.log(err);
                });
            })
            // await driver.findElement(By.name('q')).sendKeys('webdriver', Key.RETURN);
            // await driver.wait(until.titleIs('webdriver - Google Search'), 1000);
        } finally {
            await driver.quit();
            // let stdout = execSync(`python3 ./python/processScreenshots.py ${screenshotsFolder}/${filename}.png`);
            // console.log(stdout.toString());
            resolve("working");
        }

    })
}


export default createScreenshots;
