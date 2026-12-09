export type player = {
    name: string,
    hp: number,
    range: number,
    points: number, 
    color: string
}

export type cell = {
    id: number,
    x: number,
    y: number,
    occupiedBy: string | null,
}

export type playerColor = {
    name: string,
    hex: string
}
