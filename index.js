const inputBox = document.getElementById("inputBox")
const resultBox = document.getElementById("resultBox")

let convertType = "text-dia"

function convert() {
    let value = inputBox.value.toLowerCase()
    
    // Розділяємо спеціальні символи пробілами
    for (let char of specSymbols) {
        value = value.replaceAll(char, ` ${char} `)
    }
    
    resultBox.innerHTML = "";

    if (convertType == "text-dia") {
        value = value.split(" ").filter(word => word.length > 0)

        for (let i = 0; i < value.length; i++) {
            let textSyllables = getSyllables(value[i])
            let encryptedWord = enctyptDiaWord(textSyllables)

            const wordDiv = document.createElement("div")
            wordDiv.classList.add("dia-word")

            for (let j = 0; j < encryptedWord.length; j++) {
                addDiaLetter(encryptedWord[j], wordDiv)
            }

            resultBox.appendChild(wordDiv)
        }

    }
}

function addDiaLetter(letter, container = resultBox) {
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

    container.appendChild(el)
}

function enctyptDiaWord(wordSyllables) {
    let string = ""
    wordSyllables.reverse()

    for (let i = 0; i < wordSyllables.length; i++) {
        string += `${wordSyllables[i]}${i + 1 < wordSyllables.length ? "." : ""}`
    }

    return string
}