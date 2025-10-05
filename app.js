 
   const container = document.getElementById('container');
   const shape = document.getElementById('shape');
   function initPositions() {
     const contRect = container.getBoundingClientRect();
     const shpRect = shape.getBoundingClientRect();
     leftEdge = 0;
     rightEdge = contRect.width - shpRect.width;
     midLeft = (contRect.width - shpRect.width) / 2;
   }
   function handleMouseMove(event) {
     initPositions();
     const contRect = container.getBoundingClientRect();
     let x = event.clientX - contRect.left;
     if (x < contRect.width / 2) {
       shape.style.left = rightEdge + 'px';
     } else {
       shape.style.left = leftEdge + 'px';
     }
   }
   function handleMouseLeave(event) {
     
   }
   function transformShape() {
     
     shape.style.borderRadius = '0';
   
     initPositions();
     shape.style.left = midLeft + 'px';
   }
   window.onload = function() {
     initPositions();
    
     shape.style.left = midLeft + 'px';
   };
