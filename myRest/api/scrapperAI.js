const {GoogleGenerativeAI} = require('@google/generative-ai')
require('dotenv').config()

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API)
const model = genAI.getGenerativeModel({model:"gemini-2.0-flash"})

async function getScrappingAttributes(html){
    const systemInstruction = 
    `
    You are a expert html to json parser. You extract those html attributes which store information from following:
    [parent, price, productName, link, imageLink, rating, description]

    You are given an html then you return (class / id / href / src): 
    the selectors should be according to querySelector in javascript.
    \`\`\`json
    {
        "parent":// the div that just contain the below items
        "productName"://the  product name containing element,
        "price": // the element containing price,
        "rating":// element containing rating,
        "imageLink":// element containing the image,
        "link"://element containing the link to product,
        "description": // element containing description
    }

    if something is missing replace the attribute with null
    `

    const userInput = {contents: [{ role: "user", parts: [{ text: "Please Extract the attributes from : "+html }] }]}

    const result = await model.generateContent({...userInput,
        systemInstruction:
        {
            parts:
            [
                {
                    text:systemInstruction
                }
            ]
        }
    })

    const response = await result.response
    console.log(response.text())
    const JSONData = JSON.parse(response.text().replaceAll("```",'').replace("json",""))
    return JSONData
}

module.exports = {getScrappingAttributes}