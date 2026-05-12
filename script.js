let x = 0;
let y = 0;

function DomElement(selector, width, height, bg, fontSize) {
  this.selector = selector;
  this.height = height;
  this.width = width;
  this.bg = bg;
  this.fontSize = fontSize;

  this.createElement = function () {
    let element;
    const newClass = this.selector.slice(1);

    if (this.selector.startsWith('.')) {
      element = document.createElement('div');
      element.classList.add(newClass);
    } else if (this.selector.startsWith('#')) {
      element = document.createElement('p');
      element.setAttribute('id', newClass);
    }
    element.style.cssText = `
        width: ${this.width}px;
        height:${this.height}px;
        background-color: ${this.bg};
        font-size: ${this.fontSize}px;
`;
    element.textContent = 'любой текст';
    document.body.append(element);
    return element;
  };
}

const moveElement = (evt, el) => {
  if (evt.key === 'ArrowUp') {
    y -= 10;
    el.style.top = y + 'px';
    console.log('вверх');
  } else if (evt.key === 'ArrowDown') {
    y += 10;
    el.style.top = y + 'px';
    console.log('вниз');
  } else if (evt.key === 'ArrowLeft') {
    x -= 10;
    el.style.left = x + 'px';
    console.log('влево');
  } else if (evt.key === 'ArrowRight') {
    x += 10;
    el.style.left = x + 'px';
    console.log('вправо');
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const newel = new DomElement('.block', 100, 100, 'green', 15);
  const el = newel.createElement();
  el.style.position = 'absolute';

  document.addEventListener('keydown', (evt) => {
    moveElement(evt, el);
  });
});
