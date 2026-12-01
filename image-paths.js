// The project images are stored beside the HTML files, not in an assets/ folder.
// Normalize image paths from the project data whenever images are rendered dynamically.
function fixProjectImagePath(image) {
	const source = image.getAttribute('src');
	if (source && source.startsWith('assets/')) {
		image.setAttribute('src', source.slice('assets/'.length));
	}
}

function fixProjectImages(root) {
	if (root instanceof HTMLImageElement) fixProjectImagePath(root);
	root.querySelectorAll?.('img[src^="assets/"]').forEach(fixProjectImagePath);
}

fixProjectImages(document);

// Project cards, recommendations, and dialogs are created after page load as well.
new MutationObserver(records => {
	for (const record of records) {
		if (record.type === 'attributes') {
			fixProjectImagePath(record.target);
		} else {
			record.addedNodes.forEach(node => {
				if (node instanceof Element) fixProjectImages(node);
			});
		}
	}
}).observe(document.documentElement, {
	attributes: true,
	attributeFilter: ['src'],
	childList: true,
	subtree: true
});
