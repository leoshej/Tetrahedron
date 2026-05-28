const listener = {
    isDragging: false,

    // Pomocná funkce k vytvoření Point2D z události myši
    getCursor: function(e) {
        return new Point2D(e.clientX, e.clientY);
    },

    init: function() {
        window.addEventListener('mousedown', (e) => {
            this.isDragging = true;
            theTester.mouseDown(this.getCursor(e));
        });

        window.addEventListener('mousemove', (e) => {
            if (this.isDragging) {
                theTester.mouseDragged(this.getCursor(e));
            }
        });

        window.addEventListener('mouseup', (e) => {
            if (this.isDragging) {
                theTester.mouseUp(this.getCursor(e));
                this.isDragging = false;
            }
        });
    }
};

// Spuštění naslouchání ihned po načtení
listener.init();
