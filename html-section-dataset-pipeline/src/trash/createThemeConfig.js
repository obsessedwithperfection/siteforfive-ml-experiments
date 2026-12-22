
import { execSync } from 'child_process';
import fs from "fs"


function createThemeConfig(theme) {
    // https://stackoverflow.com/questions/61914997/how-to-set-headless-chrome-wait-until-the-page-is-fully-loaded-before-printing
    let stdout = execSync(`google-chrome --headless --disable-gpu --run-all-compositor-stages-before-draw --virtual-time-budget=10000 --window-size=1200,900 --screenshot=./data/${theme.name}/screenshot.png ${theme.html_path + "/index.html"}`);
    // console.log(stdout.toString());
    // fix it
    // catch the stdout

    // get the template html file names
    const templateHtmlFilesFolder = `${theme.path}/templateHtmlFiles`;
    const templateHtmlFiles = fs.readdirSync(templateHtmlFilesFolder, { withFileTypes: true })
        .filter(dirent => dirent.isFile())
        .map(dirent => dirent.name)
        .map(filename => {
            return `themes/${theme.name}/templateHtmlFiles/${filename}`;
        })

    console.log(templateHtmlFiles);


    const config = {
        "parenttheme": theme.name,
        "theme": theme.name,
        "img": `themes/${theme.name}/screenshot.png`,
        "templateHtmlFiles": templateHtmlFiles,
    }

    const dataFolder = `./data/${theme.name}`
    fs.writeFileSync(`${dataFolder}/config.json`, JSON.stringify(config));

}

export default createThemeConfig;