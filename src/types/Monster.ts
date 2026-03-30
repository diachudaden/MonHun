export interface Monster {
    image: string;
    id: string;
    name: string;
    type: string;
    weaknesses: string[];
    resistances: string[];
    element?: string[];
    size: 'small' | 'large' | 'elder';
    habitats: string[];
    threat_level: number;
}