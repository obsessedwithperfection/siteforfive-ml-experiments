
// import config from "./views/yingchen/config.js"
// import blocks from `./views/yingchen/blocks/index.js`
// import documents from "./views/yingchen/documents/index.js"
// import app from "./renderApp.js"
import { execSync } from 'child_process';
import fs from "fs"
// import v4 from 'uuid';
import { parse } from 'node-html-parser';




const removeWhiteSpace = (theme) => {

    let pwdPath = process.cwd();

    const screenshotsFolder = `${theme.html_path}/screenshots`;

    fs.readdirSync(screenshotsFolder, { withFileTypes: true })
        // .filter(dirent => dirent.isFile())
        // .filter(dirent => path.extname(dirent.name) === ".html")
        .map(dirent => dirent.name)
        .map((filename, index) => {
            const filepath = `${screenshotsFolder}/${filename}`
            // const myfolder = `${pwdPath}/` + screenshotsFolder.slice(2,)
            const mypath = `${pwdPath}/` + filepath.slice(2,)
            // console.log(myfolder);
            // console.log(mypath);
            if (index === 0) {
                // try {
                    let stdout = execSync(`python3 ./whitespaceremoval/main.py ${mypath}`);
                    console.log(stdout.toString());
                // } catch { 
                //     const html = fs.readFileSync(mypath, { encoding: 'utf8', flag: 'r' })
                //     console.log(html);
                // }
            }
        })

}

// const theme = JSON.parse(fs.readFileSync("theme.json", { encoding: 'utf8', flag: 'r' }))

export default removeWhiteSpace;

