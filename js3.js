// run when DOM is ready
  document.addEventListener('DOMContentLoaded', () => {
      // Basic page styling (body)
      document.body.style.margin = '0';
      document.body.style.fontFamily = 'Arial, Helvetica, sans-serif';
      document.body.style.background = 'white';
      document.body.style.color = '#000';

      // create a wrapper to hold content with padding similar to the screenshot
      const wrapper = document.createElement('div');
      wrapper.style.padding = '24px';
      wrapper.style.boxSizing = 'border-box';
      document.body.appendChild(wrapper);

      // Header
      const title = document.createElement('h1');
      title.textContent = 'DOM Manipulation Task';
      // Big bold heading like the screenshot
      title.style.fontSize = '72px';
      title.style.margin = '0 0 28px 0';
      title.style.lineHeight = '1';
      wrapper.appendChild(title);

      // function to create each box
      function createBox(text, bgColor = '#cfeff7') {
        const outer = document.createElement('div');
        // outer container to emulate the thick blue border spacing
        outer.style.border = '5px solid #0022cc';
        outer.style.margin = '18px 0';
        outer.style.padding = '0'; // padding applied to inner box
        outer.style.boxSizing = 'border-box';

        const inner = document.createElement('div');
        inner.textContent = text;
        inner.style.padding = '28px 36px'; // spacing inside the box
        inner.style.backgroundColor = bgColor;
        inner.style.minHeight = '72px';
        inner.style.display = 'flex';
        inner.style.alignItems = 'center';
        inner.style.fontSize = '28px';
        inner.style.fontWeight = '500';
        inner.style.boxSizing = 'border-box';

        // make the outer element expand full width of wrapper
        outer.style.width = '100%';
        inner.style.width = '100%';

        outer.appendChild(inner);
        return outer;
      }

      // Add three boxes (first one is green, others blue-ish)
      const box1 = createBox('Updated Box 1', '#9ff0b2'); // light green
      const box2 = createBox('Updated Box 2', '#cfeff7'); // light blue
      const box3 = createBox('Updated Box 3', '#cfeff7'); // light blue

      // To match screenshot spacing and width, contain boxes in a container with left/right margins
      const boxesContainer = document.createElement('div');
      boxesContainer.style.width = 'calc(100% - 40px)';
      boxesContainer.style.maxWidth = '1200px';
      boxesContainer.style.margin = '6px 20px'; // left and right spacing from page edge
      boxesContainer.appendChild(box1);
      boxesContainer.appendChild(box2);
      boxesContainer.appendChild(box3);
      wrapper.appendChild(boxesContainer);

      // Create a simple unordered list with two items (like the screenshot shows)
      const list = document.createElement('ul');
      list.style.margin = '36px 40px';
      list.style.paddingLeft = '28px';
      list.style.fontSize = '28px';
      list.style.lineHeight = '1.6';

      const li1 = document.createElement('li');
      li1.textContent = 'Item 2';
      const li2 = document.createElement('li');
      li2.textContent = 'Item 3';

      list.appendChild(li1);
      list.appendChild(li2);

      wrapper.appendChild(list);

      // Make layout responsive: shrink heading/font on small screens
      const mq = window.matchMedia('(max-width: 600px)');
      function applyResponsive(m) {
        if (m.matches) {
          title.style.fontSize = '36px';
          box1.querySelector('div').style.fontSize = '20px';
          box2.querySelector('div').style.fontSize = '20px';
          box3.querySelector('div').style.fontSize = '20px';
          list.style.fontSize = '18px';
        } else {
          title.style.fontSize = '72px';
          box1.querySelector('div').style.fontSize = '28px';
          box2.querySelector('div').style.fontSize = '28px';
          box3.querySelector('div').style.fontSize = '28px';
          list.style.fontSize = '28px';
        }
        applyResponsive(mq);
        mq.addListener(applyResponsive);
      }
  
  });