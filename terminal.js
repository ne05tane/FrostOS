const fileSystem = {
    '/': {type: 'dir', children: ['apps', 'readme.txt'] },
    '/readme.txt': {type: 'file', content: 'ermerm'},
    '/apps': {type:'dir', children: ['notes', 'games', 'mail', 'terminal']},
    '/apps/notes' : {type: 'file', content: 'for important stuff or scribbing'},
    '/apps/games' : {type: 'file', content: 'no games yet but coming soon :<'},
    '/apps/terminal': {type: 'file', content: "you're looking at it :)"},

};

let cwd = '/';
let history = [];
let historyIndex = -1;

const resultsCont = document.getElementById('terminalResultsCont');
const textInput = document.getElementById('textInput');

function print(text, cls = '') {
    const line = document.createElement('div');
    if (cls) line.className = cls;
    line.textContent = text;
    resultsCont.appendChild(line);
    resultsCont.scrollTop = resultsCont.scrollHeight;
}

function resolvePath(path) {
    if (!path || path === '.') return cwd;
    if (path === "..") {
        const parts = cwd.split('/').filter(Boolean);
        parts.pop()
        return '/' + parts.join('/')
    }
    if (path.startsWith('/')) return path.replace(/\/+$/, '');
    return (cwd === '/' ? '': cwd) + '/' + path.replace(/\/+$/, '');
}

function getNode(path) { return fileSystem[path] || null;}

const CMD = {
    hohoho() {
        print('commands:');
        print(' hohoho - this message');
        print(' ls[path] - list files');
        print(' cd <path> - change dir');
        print(' clear - clear screen');
    },

    ls(args) {
        const target = resolvePath(args[0] || '.');
        const node = getNode(target);
        if (!node) return print(`ls: ${target}: no such file or directory`, 'error :<');
        if (node.type === 'file') return print(target);
        print(node.children.join('  '));
    },
    cd(args) {
        if (!args[0]) {cwd = '/'; return;}
        const target = resolvePath(args[0]);
        if (!getNode(target)) return print(`cd: ${args[0]}: no such file or directory`, 'error :<');
        if (node.type === 'file') return print(`cd: ${args[0]}: not a directory`, 'error :<');
        cwd = target;
    },
    clear() { resultsCont.textContent = ''; },
};

function execute(input) {

    const line = document.createElement('div');
    line.className = 'cmd';
    line.textContent = `guest@frost:${cwd === '/' ? '~' : cwd}$ ${input}`;
    resultsCont.appendChild(line);
    resultsCont.scrollTop = resultsCont.scrollHeight;
    
    if (!input.trim()) return;

    history.push(input);
    historyIndex = history.length;

    const parts = input.trim().split(/\s+/);
    const cmd = parts[0];
    const args = parts.slice(1);

    if (CMD[cmd]) {
        CMD[cmd] (args);
    } else {
        print(`command not found: ${cmd}`, 'error :<');
    }
}

textInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        execute(textInput.value);
        textInput.value = '';
        return;
    }
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex < history.length) {historyIndex++; textInput.value = history[historyIndex] || ''; }
        return;
    }
    if (e.key.length === 1) historyIndex = history.length;
});

print('type "hohoho" to get started.' );
