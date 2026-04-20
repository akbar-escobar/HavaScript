// turing complete:
//     - variable
//     - change variable data
//     - conditional brancing (if else)
//     - loop
// ex:
// x = 3
// while x > 0
//     print x
//     x = x - 1

import strict from "assert/strict"
import { readFileSync } from "fs"
import { type } from "os"

function sourceCode() {
    const fileDir = "./main.hv"
    return readFileSync(fileDir, "utf8")
}

function lexer() {
    const srcChar = sourceCode().split("")
    let word = ""
    let token = [] as { type: string, value: any }[]
    let wordToken: string[] = []
    let isStr = false

    for (const char of srcChar) {
        if (!isStr && (char === ` ` || char === `\n`)) {
            wordToken.push(word)
            word = ""
        } else word += char

        if (char === `"`) isStr = !isStr
    }

    for (const value of wordToken) {
        if (value === "data" || value === "say") token.push({
            type: "keyword", value: value
        })
        else if (value === "=") token.push({
            type: "operator", value: value
        })
        else if (Number(value)) token.push({
            type: "integer", value: Number(value)
        })
        else if (value[0] === `"`) token.push({
            type: "string", value: value
        })
        else token.push({
            type: "identifier", value: value
        })
    }

    return token
}

function parser() {
    const token = lexer()
    const ast = [] as { type: string, name: any, value: any }[]

    for (let i = 0; i < token.length; i++) {
        if (token[i].type === "keyword") {
            if (token[i].value === "data" &&
                token[i + 1].type === "identifier" &&
                token[i + 2].value === "=") {
                ast.push({
                    type: "variableDeclaration",
                    name: token[i + 1].value,
                    value: token[i + 3].value
                })
            }
            if (token[i].value === "say" &&
                token[i + 1].type === "identifier") {
                ast.push({
                    type: "printStatement",
                    name: token[i + 1].value, // placeholder
                    value: token[i + 1].value,
                })
            }
        }
    }

    return ast
}

function interpreter() {
    const astParser = parser()
    const memory = [] as { name: any, value: any }[]

    for (const ast of astParser) {
        if (ast.type === "variableDeclaration") {
            memory.push({ name: ast.name, value: ast.value })
        }
        else if (ast.type === "printStatement") {
            for (const mem of memory) {
                if (ast.name === mem.name) console.log(mem.value)
            }
        }
    }
    // console.log(memory)
}

interpreter()
