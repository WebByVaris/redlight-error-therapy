function triggerLegacyErrors() {
    console.error("Uncaught ReferenceError: jQuery is not defined");
    console.error("Uncaught TypeError: $(...).modal is not a function");
    console.error("Uncaught SyntaxError: Unexpected token '<' (at main.js:1:1) - likely returned HTML instead of JS");
    console.error("Uncaught RangeError: Maximum call stack size exceeded");

    const components = ['Sidebar', 'Header', 'UserProfile', 'DataGrid'];
    const comp = components[Math.floor(Math.random() * components.length)];
    console.error(`Warning: Each child in a list should have a unique "key" prop. Check the render method of \`${comp}\`.`);
    console.error(`Error: Objects are not valid as a React child (found: object with keys {id, name}). If you meant to render a collection of children, use an array instead.`);

    try {
        const x = undefined;
        x.prop;
    } catch (e) {
        console.error("Uncaught TypeError: Cannot read properties of undefined (reading 'prop') at dangerous-legacy-script.js:42:12");
    }

    try {
        JSON.parse("{{some-invalid-json}}");
    } catch (e) {
        console.error("Uncaught SyntaxError: Unexpected token { in JSON at position 0");
    }
}
