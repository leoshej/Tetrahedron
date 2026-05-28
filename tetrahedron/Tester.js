class Tester {
    constructor() {
        // Vygeneruje 4 náhodné 3D body v okruhu obrazovky
        this.A = this.randomPoint();
        this.B = this.randomPoint();
        this.C = this.randomPoint();
        this.D = this.randomPoint();

        // Čtyři náhodné barvy pro stěny
        this.ColorABC = this.randomColor();
        this.ColorADB = this.randomColor();
        this.ColorACD = this.randomColor();
        this.ColorBDC = this.randomColor();

        // Proměnné pro uchování stavu interakce
        this.cursor0 = null;
        this.alpha0 = 0;
        this.phi0 = 0;

        // Okamžité první vykreslení
        this.paint();
    }

    randomPoint() {
        // Náhodné souřadnice od -200 do 200
        const scale = 400;
        return new Point3D(
            (Math.random() - 0.5) * scale,
            (Math.random() - 0.5) * scale,
            (Math.random() - 0.5) * scale
        );
    }

    randomColor() {
        let r = Math.floor(Math.random() * 256);
        let g = Math.floor(Math.random() * 256);
        let b = Math.floor(Math.random() * 256);
        return `rgb(${r}, ${g}, ${b})`;
    }

    paintTriangle(U, V, W, color) {
        if (theObserver.isFront(U, V, W)) {
            let u2 = theObserver.transform(U);
            let v2 = theObserver.transform(V);
            let w2 = theObserver.transform(W);
            thePainter.fillTriangle(u2, v2, w2, color);
        }
    }

    paint() {
        // Obarvení okna na světle modro. 
        // Odečítáme poloviny kvůli posunu centra z Painter.js
        let w = window.innerWidth;
        let h = window.innerHeight;
        thePainter.fillRect(-w/2, -h/2, w, h, 'lightblue');

        // Vykreslení všech stěn
        this.paintTriangle(this.A, this.B, this.C, this.ColorABC);
        this.paintTriangle(this.A, this.D, this.B, this.ColorADB);
        this.paintTriangle(this.A, this.C, this.D, this.ColorACD);
        this.paintTriangle(this.B, this.D, this.C, this.ColorBDC);
    }

    mouseDown(cursor) {
        this.cursor0 = cursor;
        this.alpha0 = theObserver.alpha;
        this.phi0 = theObserver.phi;
        this.paint();
    }

    mouseDragged(cursor) {
        if (!this.cursor0) return;
        let dx = cursor.x - this.cursor0.x;
        let dy = cursor.y - this.cursor0.y;
        theObserver.setAngles(this.alpha0 + dx, this.phi0 + dy);
        this.paint();
    }

    mouseUp(cursor) {
        if (!this.cursor0) return;
        let dx = cursor.x - this.cursor0.x;
        let dy = cursor.y - this.cursor0.y;
        theObserver.setAngles(this.alpha0 + dx, this.phi0 + dy);
        this.paint();
        
        // Ukončení tahu myši
        this.cursor0 = null;
    }
}

// Inicializace třetího globálního objektu
const theTester = new Tester();
