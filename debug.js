// debug.js - Find out what's on the page
console.log("=== DEBUG START ===");

// Method 1: Log ALL text content
console.log("ALL TEXT NODES:");
const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    null,
    false
);

let node;
let foundWeather = false;
let foundOverview = false;

while (node = walker.nextNode()) {
    const text = node.textContent.trim();
    if (text.includes('Weather') || text.includes('Overview')) {
        console.log(`Found: "${text}"`);
        console.log(`  Parent tag: ${node.parentNode.tagName}`);
        console.log(`  Parent class: ${node.parentNode.className}`);
        console.log(`  Parent HTML:`, node.parentNode.outerHTML.substring(0, 200));
        
        if (text.includes('Weather')) foundWeather = true;
        if (text.includes('Overview')) foundOverview = true;
    }
}

// Method 2: Search for specific patterns
console.log("\nSEARCHING FOR BUTTONS:");
const searchTexts = ['Weather', 'Overview', 'Agriculture', 'Fishing', 'Solar'];
searchTexts.forEach(text => {
    const xpath = `//*[contains(text(), "${text}")]`;
    try {
        const result = document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
        const element = result.singleNodeValue;
        if (element) {
            console.log(`Found "${text}" in:`, element);
            console.log(`  Full HTML:`, element.outerHTML);
        }
    } catch (e) {}
});

// Method 3: Highlight what we find
console.log("\nHIGHLIGHTING FOUND ELEMENTS:");
document.querySelectorAll('*').forEach(el => {
    const text = el.textContent?.trim();
    if (text && searchTexts.some(btn => text.includes(btn))) {
        console.log(`Highlighting: "${text.substring(0, 50)}..."`);
        el.style.border = '2px solid red !important';
        el.style.padding = '5px !important';
    }
});

console.log(`\nRESULTS: Weather found: ${foundWeather}, Overview found: ${foundOverview}`);
console.log("=== DEBUG END ===");

// Also log the entire body structure to understand
setTimeout(() => {
    console.log("Body innerHTML (first 2000 chars):", document.body.innerHTML.substring(0, 2000));
}, 1000);