const editor = document.getElementById("editor");
const preview = document.getElementById("preview");
function updatePreview() {
    preview.innerHTML = editor.innerHTML;
}
function formatText(command, value = null) {
    document.execCommand(command, false, value);
    updatePreview();
}
function changeFontSize(size) {
    document.execCommand("fontSize", false, size);
    updatePreview();
}
function clearFormat() {
    document.execCommand("removeFormat", false, null);
    updatePreview();
}
editor.addEventListener("input", updatePreview);
function printPDF() {
    const printWindow = window.open('', '', 'width=800,height=600');
    printWindow.document.write(`
        <html>
        <head>
            <title>Print PDF</title>
            <style>
                body {
                    font-family: Arial;
                    padding: 20px;
                }
            </style>
        </head>
        <body>
            ${preview.innerHTML}
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
}
updatePreview();