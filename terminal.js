const fileSystem = {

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
    help() {
        print('commands:');
        print(' help - this message');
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
        cwd = target;
    },
    clear() { resultsCont.textContent = ''; },
};



