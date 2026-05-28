class Point3D {
    constructor(x, y, z) {
        this.x = x;
        this.y = y;
        this.z = z;
    }
}

class Observer {
    constructor() {
        this.setAngles(0, 0);
    }

    setAngles(newAlpha, newPhi) {
        this.alpha = newAlpha;
        this.phi = newPhi;
    }

    rotateX(U) {
        let rad = this.alpha * Math.PI / 180;
        let cosA = Math.cos(rad);
        let sinA = Math.sin(rad);
        let newY = U.y * cosA - U.z * sinA;
        let newZ = U.y * sinA + U.z * cosA;
        return new Point3D(U.x, newY, newZ);
    }

    rotateY(U) {
        let rad = this.phi * Math.PI / 180;
        let cosP = Math.cos(rad);
        let sinP = Math.sin(rad);
        let newX = U.x * cosP + U.z * sinP;
        let newZ = -U.x * sinP + U.z * cosP;
        return new Point3D(newX, U.y, newZ);
    }

    project(U) {
        // Jednoduše zahodí osu Z a převede na 2D
        return new Point2D(U.x, U.y);
    }

    transform(U) {
        return this.project(this.rotateY(this.rotateX(U)));
    }

    isFront(U, V, W) {
        let u2 = this.transform(U);
        let v2 = this.transform(V);
        let w2 = this.transform(W);

        // Křížový součin pro 2D plochu - zjištění, zda body jdou proti směru hodinových ručiček
        // Kvůli orientaci y osy dolů na obrazovce je podmínka CCW menší než nula
        let crossProduct = (v2.x - u2.x) * (w2.y - u2.y) - (v2.y - u2.y) * (w2.x - u2.x);
        return crossProduct < 0; 
    }
}

// Inicializace druhého globálního objektu
const theObserver = new Observer();
