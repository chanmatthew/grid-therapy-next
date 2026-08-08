export interface Stage {
  passed?: boolean;
}

export interface LevelSize {
  rows: number;
  cols: number;
}

export interface Level extends LevelSize {
  stages: Stage[];
}
