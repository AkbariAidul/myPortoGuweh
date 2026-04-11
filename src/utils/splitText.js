// Custom SplitText utility (alternative to GSAP's premium SplitText plugin)
export const splitTextIntoChars = (element) => {
  if (!element) return [];
  
  const text = element.textContent;
  element.innerHTML = '';
  
  const chars = [];
  
  text.split('').forEach((char) => {
    const span = document.createElement('span');
    span.className = 'char';
    span.style.display = 'inline-block';
    span.textContent = char === ' ' ? '\u00A0' : char;
    element.appendChild(span);
    chars.push(span);
  });
  
  return chars;
};

export const splitTextIntoWords = (element) => {
  if (!element) return [];
  
  const text = element.textContent;
  element.innerHTML = '';
  
  const words = [];
  
  text.split(' ').forEach((word, index) => {
    const span = document.createElement('span');
    span.className = 'word';
    span.style.display = 'inline-block';
    span.textContent = word;
    element.appendChild(span);
    words.push(span);
    
    // Add space after word (except last word)
    if (index < text.split(' ').length - 1) {
      element.appendChild(document.createTextNode(' '));
    }
  });
  
  return words;
};

export const splitTextIntoLines = (element) => {
  if (!element) return [];
  
  const text = element.textContent;
  const words = text.split(' ');
  element.innerHTML = '';
  
  const lines = [];
  let currentLine = document.createElement('div');
  currentLine.className = 'line';
  currentLine.style.overflow = 'hidden';
  
  words.forEach((word, index) => {
    const span = document.createElement('span');
    span.style.display = 'inline-block';
    span.textContent = word;
    currentLine.appendChild(span);
    
    if (index < words.length - 1) {
      currentLine.appendChild(document.createTextNode(' '));
    }
  });
  
  element.appendChild(currentLine);
  lines.push(currentLine);
  
  return lines;
};
