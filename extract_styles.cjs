const fs = require('fs');

function rgbToHex(color) {
    const r = Math.round(color.r * 255);
    const g = Math.round(color.g * 255);
    const b = Math.round(color.b * 255);
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function traverse(node, styles = new Set(), colors = new Set()) {
    if (node.fills) {
        node.fills.forEach(fill => {
            if (fill.type === 'SOLID' && fill.visible !== false) {
                colors.add(rgbToHex(fill.color));
            }
        });
    }
    if (node.style) {
        const s = node.style;
        const styleStr = `Font: ${s.fontFamily}, Size: ${s.fontSize}, Weight: ${s.fontWeight}, LS: ${s.letterSpacing}, LH: ${s.lineHeightPx}px`;
        styles.add(styleStr);
    }
    if (node.backgroundColor) {
        colors.add(rgbToHex(node.backgroundColor));
    }

    // Layout
    if (node.paddingLeft || node.paddingTop) {
        // console.log(`Padding: ${node.paddingTop} ${node.paddingRight} ${node.paddingBottom} ${node.paddingLeft}`);
    }

    if (node.children) {
        node.children.forEach(child => traverse(child, styles, colors));
    }
    return { styles, colors };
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
        let allStyles = new Set();
        let allColors = new Set();

        for (constRsId in nodes) {
            const result = traverse(nodes[constRsId].document);
            result.styles.forEach(s => allStyles.add(s));
            result.colors.forEach(c => allColors.add(c));
        }

        console.log(`--- ${file} ---`);
        console.log('Colors:', Array.from(allColors).join(', '));
        console.log('Typography:', Array.from(allStyles).join('\n'));
        console.log('\n');
    } catch (e) {
        console.error(`Error processing ${file}:`, e.message);
    }
});
