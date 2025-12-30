
let img = React.createElement('img', { src: "./img/logo.svg" });
let a1 = React.createElement('a', null, "About me");
let a2 = React.createElement('a', null, "Portfolio");
let a3 = React.createElement('a', null, "Services");
let a4 = React.createElement('a', null, "Blog");
let r1 = React.createElement('a', null, "Book a call");

let leftNav = React.createElement('div', { className: 'leftNav' }, [img, a1, a2, a3, a4])
let rightNav = React.createElement('div', { className: 'rightNav' }, [r1])

let navbar = React.createElement('div', { className: 'navbar' }, [leftNav, rightNav])

let mainLefth1 = React.createElement('h1', null, "+200");
let mainLeftP = React.createElement('p', null, 'Project Completed')

let mainLeft = React.createElement('div', { className: 'mainLeft' }, [mainLefth1, mainLeftP])


let mainRighth1 = React.createElement('h1', null, "+200");
let MainRightp = React.createElement('p', null, 'Project Completed')

let mainRight = React.createElement('div', { className: 'mainRight' }, [mainRighth1, MainRightp])

let main = React.createElement('div', { className: 'main' }, [mainLeft, mainRight])

let hello = React.createElement('h1', { className: 'hello' }, 'Hello');
let p = React.createElement('p', { className: 'para' }, "it's D.Nova a design wizerd")
let scroll = React.createElement('p', { className: 'scroll' }, "Scroll Down")



let parent = React.createElement('div', { className: 'parent' }, [navbar, main, hello, p, scroll])
let root = ReactDOM.createRoot(document.querySelector('#container'))

root.render(parent)