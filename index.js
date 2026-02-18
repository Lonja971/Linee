const inputBox = document.getElementById("inputBox")
const resultBox = document.getElementById("resultBox")

let convertType = "text-dia"

function convert() {
    let value = inputBox.value.toLowerCase()
    resultBox.innerHTML = "";

    if (convertType == "text-dia") {
        value = value.split(" ")

        for (let i = 0; i < value.length; i++) {
            let textSyllables = getSyllables(value[i])
            let encryptedWord = enctyptDiaWord(textSyllables)
    
            for (let i = 0; i < encryptedWord.length; i++) {
                addDiaLetter(encryptedWord[i])
            }

            if (i + 1 < value.length) {
                addSpaceBlock()
            }
        }

    }
}

function addDiaLetter(letter) {
    if (!LETTERS_DIA[letter]) {return}

    const letterBlocks = LETTERS_DIA[letter]

    const el = document.createElement("div")
    el.classList.add("dia-letter")

    for (let line = 0; line < letterBlocks.length; line++) {
        const lineEl = document.createElement("div")
        lineEl.classList.add("dia-line")

        for (let block = 0; block < letterBlocks[line].length; block++) {
            const blockEl = document.createElement("div")
            blockEl.classList.add("dia-block")
            if (letterBlocks[line][block] == 1) {
                blockEl.classList.add("full")
            }

            lineEl.appendChild(blockEl)
        }

        el.appendChild(lineEl)
    }

    resultBox.appendChild(el)
}

function addSpaceBlock() {
    const el = document.createElement("div")
    el.classList.add("space")
    resultBox.appendChild(el)
}

function enctyptDiaWord(wordSyllables) {
    let string = ""
    wordSyllables.reverse()

    for (let i = 0; i < wordSyllables.length; i++) {
        string += `${wordSyllables[i]}${i + 1 < wordSyllables.length ? "." : ""}`
    }

    return string
}