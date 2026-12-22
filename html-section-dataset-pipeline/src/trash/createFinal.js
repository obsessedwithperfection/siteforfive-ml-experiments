import fs from "fs"
import fse from 'fs-extra';
// import v4 from 'uuid';
import createSections from "./createSections.js";
// import createDocument from "./createDocument.js";
import process from "process";


function createFinal(theme) {

    // choose the uuid for foldername in case of any name conflict

    // console.log(theme.name)
    // console.log(theme.html_path)
    // console.log(theme)


    const dataFolder = `./data/${theme.name}`
    const dataFolderAssets = `./data/${theme.name}/${theme.asset_path}`

    fs.rmSync(dataFolder, { recursive: true, force: true });
    fs.mkdirSync(dataFolder, true);

    fs.rmSync(dataFolderAssets, { recursive: true, force: true });
    fs.mkdirSync(dataFolderAssets, true);
    
    console.log(theme.html_path)
    console.log(dataFolderAssets)
    console.log(dataFolder)
    fse.copySync(theme.html_path, dataFolderAssets, { overwrite: true | false });
    
    
    // Now remove the html files from the folder
    // fs.readdirSync(dataFolderAssets, { withFileTypes: true })
    // .filter(dirent => dirent.isFile())
    // .map(dirent => dirent.name)
    // .map(filename => {
    //     // console.log(filename)
    //     fs.rmSync(dataFolderAssets + "/" + filename);
        
    // })
    

    // remove screenshots html file
    // const screenShotsHtmlFolder = `${theme.html_path}/screenshotsHtml`;
    




}

export default createFinal;