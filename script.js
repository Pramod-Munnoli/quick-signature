    
        const colorPicker = document.getElementById('colorpicker');
        const canvasColor = document.getElementById('canvascolor');
        const clearButton = document.getElementById('clearButton');
        const saveButton = document.getElementById('SuccessButton');
        const retrieveButton = document.getElementById('retrieveButton');
        const canvas = document.getElementById('mycanvas');
        const ctx = canvas.getContext('2d');
        const fontPicker = document.getElementById('fontPicker');

        // FIX: sync canvas buffer to CSS size
        function resizeCanvas() {
            const rect = canvas.getBoundingClientRect();
            canvas.width = rect.width;
            canvas.height = rect.height;
            
            // Restore background color after resize
            ctx.fillStyle = canvasColor.value || '#fff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // drawing state
        let isDrawing = false;
        let lastX = 0;
        let lastY = 0;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';

        ctx.strokeStyle = colorPicker.value || '#000';
        ctx.lineWidth = Number(fontPicker.value) || 2;
        ctx.fillStyle = canvasColor.value || '#fff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);  // FIX
        
        // color change
        colorPicker.addEventListener('change', (e) => {
            ctx.strokeStyle = e.target.value;
        });

        // background color
        canvasColor.addEventListener('change', (e) => {
            ctx.fillStyle = e.target.value;
            ctx.fillRect(0, 0, canvas.width, canvas.height);  // FIX
        });

        // start draw
        canvas.addEventListener('mousedown', (e) => {
            isDrawing = true;
            lastX = e.offsetX;
            lastY = e.offsetY;
        });

        // draw
        canvas.addEventListener('mousemove', (e) => {
            if (!isDrawing) return;

            ctx.beginPath();
            ctx.moveTo(lastX, lastY);
            ctx.lineTo(e.offsetX, e.offsetY);
            ctx.stroke();

            lastX = e.offsetX;
            lastY = e.offsetY;
        });

        // stop draw
        canvas.addEventListener('mouseup', () => isDrawing = false);
        canvas.addEventListener('mouseleave', () => isDrawing = false);

        // touch events for mobile
        canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            const rect = canvas.getBoundingClientRect();
            isDrawing = true;
            lastX = touch.clientX - rect.left;
            lastY = touch.clientY - rect.top;
        });

        canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            if (!isDrawing) return;
            
            const touch = e.touches[0];
            const rect = canvas.getBoundingClientRect();
            
            ctx.beginPath();
            ctx.moveTo(lastX, lastY);
            ctx.lineTo(touch.clientX - rect.left, touch.clientY - rect.top);
            ctx.stroke();

            lastX = touch.clientX - rect.left;
            lastY = touch.clientY - rect.top;
        });

        canvas.addEventListener('touchend', (e) => {
            e.preventDefault();
            isDrawing = false;
        });

        // FIX: proper line width change
        fontPicker.addEventListener('change', (e) => {
            ctx.lineWidth = Number(e.target.value);
        });

        // clear
        clearButton.addEventListener('click', () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        });

        // save to localstorage
        saveButton.addEventListener('click', () => {
            localStorage.setItem('savedSignature', canvas.toDataURL());
            const link = document.createElement('a');
            link.download = 'signature.png';
            link.href = canvas.toDataURL();
            link.click();

        });

        // retrieve
        retrieveButton.addEventListener('click', () => {
            const saved = localStorage.getItem('savedSignature');
            if (!saved) return;

            const img = new Image();
            img.src = saved;

            img.onload = () => {
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            };
        });

        retrieveButton.addEventListener('click', () => {
            const saved = localStorage.getItem("savedSignature");
            if (!saved) return;

            const img = new Image();
            img.src = saved;
            img.onload = () => {
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            };
        });