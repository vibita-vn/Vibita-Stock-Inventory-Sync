const fs = require('fs');

function extractText(node, indent = 0) {
    let result = '';
    const spaces = ' '.repeat(indent);

    if (node.name) {
        if (node.characters) {
            result += `${spaces}- [${node.type}] ${node.name}: "${node.characters.replace(/\n/g, '\\n')}"\n`;
        } else {
            result += `${spaces}- [${node.type}] ${node.name}\n`;
        }
    }

    if (node.children) {
        node.children.forEach(child => {
            result += extractText(child, indent + 2);
        });
    }
    return result;
}

const files = [
    'figma_dashboard.json',
    'figma_notifications.json',
    'figma_account.json',
    'figma_billing.json'
];

files.forEach(file => {
    try {
        const data = JSON.parse(fs.readFileSync(file, 'utf8'));
        const nodes = data.nodes;
        let output = `--- ${file} ---\n`;
        for (const nodeId in nodes) {
            output += extractText(nodes[nodeId].document);
        }
        console.log(output);
    } catch (e) {
        console.error(`Error processing ${file}:`, e.message);
    }
});
