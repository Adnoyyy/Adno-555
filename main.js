const content = document.getElementById("content");

/* ========= FOOTER ========= */
function footer(){
  return `
    <hr>
    <p style="font-size:14px;color:gray">
      © 2026 | JavaScript Project | Jamhuriya University
    </p>
  `;
}

/* ========= HOME ========= */
function home(){
  content.innerHTML = `
    <h2>Welcome 🚀</h2>
    <p>JavaScript Interactive Project</p>

    <h3>📘 Chapters Overview</h3>
    <ul>
      <li>Chapter 7: Objects</li>
      <li>Chapter 8: DOM</li>
      <li>Chapter 9: Events</li>
    </ul>

    ${footer()}
  `;
}

/* ========= ABOUT ========= */
function about(){
  content.innerHTML = `
    <h2>About Me</h2>
    <img src="deeqo.jpeg" style="width:150px;border-radius:50%">
    <p><b>Name:</b> Adno Aweys Mohamed</p>
    <p><b>ID:</b> C5</p>
    <p><b>Faculty:</b> IT</p>
    <p><b>University:</b> Jamhuriya University</p>

    <a href="https://www.w3schools.com/js/" target="_blank">W3Schools</a><br>
    <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">MDN</a>

    ${footer()}
  `;
}

/* ========= CHAPTER BUTTONS ========= */
function chapters(){
  content.innerHTML = `
    <h2>Chapters</h2>
    <button onclick="ch7()">Chapter 7</button>
    <button onclick="ch8()">Chapter 8</button>
    <button onclick="ch9()">Chapter 9</button>
    <button onclick="contact()">Contact</button>
    ${footer()}
  `;
}

/* ========= CHAPTER 7 – OBJECTS ========= */
function ch7(){
  content.innerHTML = `
    <h2>Chapter 7: Objects</h2>
<pre>
1. let person 
2. person.name
3. person.age 
4. delete person
5. let car 
6. car.brand
7. let user 
8. user.login()
9. function Student
10. let s1 = new Student
11. Object.keys
12. Object.values
13. Object.entries
14. forlet k in person
15. person.hasOwnProperty
16. Object.freeze
17. Object.seal
18. JSON.stringify
19. let copy 
20. let obj2 
</pre>
    ${footer()}
  `;
}

/* ========= CHAPTER 8 – DOM ========= */
function ch8(){
  content.innerHTML = `
    <h2>Chapter 8: DOM</h2>

    <p id="text">DOM Text</p>
    <button onclick="domColor()">Color</button>
    <button onclick="domText()">Text</button>
    <button onclick="domBorder()">Border</button>
    <button onclick="domHideShow()">Hide/Show</button>

<pre>
1. document.getElementById
2. document.getElementsByTagName
3. document.querySelector
4. document.querySelectorAll
5. text.innerHTML 
6. text.textContent 
7. text.style.color 
8. text.style.background 
9. text.style.fontSize 
10. text.setAttribute
11. text.getAttribute
12. text.removeAttribute
13. text.classList.add
14. text.classList.remove
15. text.classList.toggle
16. document.createElement
17. appendChild()
18. remove();
19. parentElement
20. nextElementSibling
</pre>
    ${footer()}
  `;
}

/* ========= DOM FUNCTIONS ========= */
function domColor(){
  document.getElementById("text").style.color = "blue";
}
function domText(){
  document.getElementById("text").textContent = "Text changed!";
}
function domBorder(){
  document.getElementById("text").style.border = "2px solid red";
}
function domHideShow(){
  let t = document.getElementById("text");
  t.style.display = t.style.display === "none" ? "block" : "none";
}

/* ========= CHAPTER 9 – EVENTS ========= */
function ch9(){
  content.innerHTML = `
    <h2>Chapter 9: Events</h2>

    <button onclick="clickEvent()">Click</button>
    <input onkeyup="typeEvent(this.value)">
    <button onmouseover="hoverEvent(this)" onmouseout="hoverOut(this)">Hover</button>

    <p id="output"></p>

<pre>
1. onclick
2. ondblclick
3. onmouseover
4. onmouseout
5. onkeyup
6. onkeydown
7. onchange
8. onfocus
9. onblur
10. onsubmit
11. onload
12. onresize
13. onscroll
14. addEventListener
15. removeEventListener
16. event.target
17. preventDefault
18. stopPropagation
19. keyboard event
20. mouse event
</pre>
    ${footer()}
  `;
}

/* ========= EVENT FUNCTIONS ========= */
function clickEvent(){
  document.getElementById("output").innerHTML = "Clicked!";
}
function typeEvent(v){
  document.getElementById("output").innerHTML = v;
}
function hoverEvent(b){
  b.style.background="green"; b.style.color="white";
}
function hoverOut(b){
  b.style.background=""; b.style.color="";
}

/* ========= CONTACT ========= */
function contact(){
  content.innerHTML = `
    <h2>Contact</h2>
    <p>Name: Adno Aweys Mohamed</p>
    <p>Email: adno@gmail.com</p>
    <p>University: Jamhuriya University</p>
    ${footer()}
  `;
}

/* ========= DEFAULT ========= */
home()