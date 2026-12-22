import fs from "fs"
import particularThemeProcessing from './src/particularThemeProcessing.js';
import replacingContactFormTesting from './src/replacingContactFormTesting.js';




const themes_directories = [
    // {
    //     name: "themefisher",
    //     path: "./themes/themesfisher",
    //     html_path: "theme"
    // },
    {
        name: "tooplate",
        path: "./themes/tooplate",
        html_path: ""
    },
    // {
    //     name: "materialize",
    //     path: "./themes/materialize",
    //     html_path: ""
    // },
    // {
    //     name: "company",
    //     path: "./themes/company",
    //     html_path: ""
    // },
]

function isLetter(str) {
    return str.length === 1 && str.match(/[a-z]/i);
}

const filter_themes = [
    // using ls -a command to list down all the directory names
    "clean_work",
    // "crispy_kitchen",
    // "gotto_job",
    // "klassy_cafe",
    // "moso_interior",
    // "tween_agency",
    // "waso_strategy",
    // "jubilee",
    // "mamba",
    // "nubis",
    // "terapia",
    // "travela",

]

const getDirectories = (directory) => {

    fs.readdirSync(directory.path, { withFileTypes: true })
        .filter(dirent => dirent.isDirectory())
        // here this filter is used to process only particular theme.
        .filter(dirent => filter_themes.includes(dirent.name))
        .map(dirent => {
           
            const theme = {
                name: dirent.name,
                path: directory.path + "/" + dirent.name,
                // If there is an html path then - I will write it letter.
                html_path: directory.path + "/" + dirent.name + (directory.html_path ? "/" : "") + directory.html_path,
                asset_path: directory.html_path,
                source: directory.name
            }

            console.log("Now processing : " + theme.name)
            try {
                particularThemeProcessing(theme);
            } catch (err) {
                console.log(err);
            }
        })
}

const iterateThemesDirectories = (themes_directories) => {
    themes_directories.map((directory, index) => {
        getDirectories(directory);
    })
}

const dataFolder = `./data`;
fs.rmSync(dataFolder, { recursive: true, force: true });
fs.mkdirSync(dataFolder, true);

iterateThemesDirectories(themes_directories);


