// vanta.d.ts
declare module 'vanta' {
    const Vanta: any; // Definimos 'Vanta' como cualquier tipo
    export = Vanta;
}

declare module 'vanta/dist/vanta.birds.min' {
    const Birds: any;
    export = Birds;
}

declare module 'vanta/dist/vanta.net.min' {
    const Net: any;
    export = Net;
}

declare module 'vanta/dist/vanta.globe.min' {
    const Globe: any;
    export = Globe;
}

declare module 'vanta/dist/vanta.fog.min' {
    const FOG: any;
    export = FOG;
}