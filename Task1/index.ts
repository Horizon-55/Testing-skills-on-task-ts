type Unit = 'mm' | 'cm' | 'm' | 'km' | 'in' | 'ft' | 'yd' | 'mi'; // одиниці вимірювання

interface InputData{ // вхідні дані
    distance: {
        unit : Unit;
        value: number;
    },
    convertTo: Unit;
};

interface OutputData { // вихідні дані
    unit : Unit;
    value: number;
}

const To_Meters: Record<Unit, number> = { // переводимо в метри
    mm: 0.001,
    cm: 0.01,
    m: 1,
    km: 1000,
    in: 0.0254,
    ft: 0.3048,
    yd: 0.9144,
    mi: 1609.34,
}

const convertDistance = (data: InputData): OutputData => {
    const { value, unit: from_unit } = data.distance;
    const Tounit = data.convertTo;

    //переводимо в метри 
    const meters = value * To_Meters[from_unit];

    //переводимо з метрів в цільову одиницю
    const convertedValue = meters / To_Meters[Tounit];

    //заокруглення до сотих
    return {
        unit: Tounit,
        value: convertedValue,
    };
};

const inputData: InputData = {
    distance: {
        unit: 'mm',
        value: 1000,
    },
    convertTo: 'm',
};

//результат
let result = convertDistance(inputData);
//console.log(`${inputData.distance.value} ${inputData.distance.unit} = ${result.value} ${result.unit}`);

//Task 2 
type DataItem = Record<string, any>;

interface RuleModel<T>{
    apply(data: T[], criteria: any): T[];
};

interface Condition{
    include?: DataItem[];
    execute?: DataItem[];
    sort_by?: string[];
}

const Rules: Record<string, RuleModel<DataItem>> = {
  // Правило включення
  include: {
    apply: (data: DataItem[], criteriaList: DataItem[]) => 
      data.filter(item => 
        criteriaList.some(criteria => 
          Object.entries(criteria).every(([key, val]) => item[key] === val)
        )
      )
  },

  // Правило виключення
  exclude: {
    apply: (data: DataItem[], criteriaList: DataItem[]) => 
      data.filter(item => 
        !criteriaList.some(criteria => 
          Object.entries(criteria).every(([key, val]) => item[key] === val)
        )
      )
  },

  // Правило сортування
  sort_by: {
    apply: (data: DataItem[], keys: string[]) => 
      [...data].sort((a, b) => {
        for (const key of keys) {
          if (a[key] > b[key]) return 1;
          if (a[key] < b[key]) return -1;
        }
        return 0;
      })
  }
};

function processData<T extends DataItem>(input:{ data: T[], conditionsKey: Condition }){
    let result = [...input.data];
    //проходимо по всіх ключах та умовах
    Object.entries(input.conditionsKey).forEach(([ruleName, criteria]) => {
        const rule = Rules[ruleName];
        if (rule) {
            result = rule.apply(result as T[], criteria) as T[];
        }
    });
    return { result };
}

const input = {
  "data": [
    {"user": "mike@mail.com", "rating": 20, "disabled": false},
    {"user": "greg@mail.com", "rating": 14, "disabled": false},
    {"user": "john@mail.com", "rating": 25, "disabled": true}
  ],
  "condition": {"exclude": [{"disabled": true}], "sort_by": ["rating"]}
};

console.log(JSON.stringify(processData({ data: input.data, conditionsKey: input.condition }), null, 2));

//Task 3 
interface Point { x: number; y: number; z: number; }

class AsteroidFinder {
    private asteroid: Point;
    private history: Point[] = [];
    private readonly MAX = 100;

    constructor() {
        // Випадкова точка астероїда
        this.asteroid = {
            x: Math.floor(Math.random() * (this.MAX + 1)),
            y: Math.floor(Math.random() * (this.MAX + 1)),
            z: Math.floor(Math.random() * (this.MAX + 1))
        };
    }

    // Функція f(z) - відстань від зонда до астероїда
    private getDistance(z: Point): number {
        this.history.push(z);
        return Math.sqrt(
            Math.pow(z.x - this.asteroid.x, 2) +
            Math.pow(z.y - this.asteroid.y, 2) +
            Math.pow(z.z - this.asteroid.z, 2)
        );
    }

    public solve() {
        // Активуємо 3 зонди в кутах осей
        const p1 = { x: 0, y: 0, z: 0 };
        const p2 = { x: this.MAX, y: 0, z: 0 };
        const p3 = { x: 0, y: this.MAX, z: 0 };
        const p4 = { x: 0, y: 0, z: this.MAX };

        const r1 = this.getDistance(p1);
        const r2 = this.getDistance(p2);
        const r3 = this.getDistance(p3);
        const r4 = this.getDistance(p4);

        //розв'язуємо систему рівнянь для знаходження координат астероїда
        const x = (Math.pow(r1, 2) - Math.pow(r2, 2) + Math.pow(this.MAX, 2)) / (2 * this.MAX);
        const y = (Math.pow(r1, 2) - Math.pow(r3, 2) + Math.pow(this.MAX, 2)) / (2 * this.MAX);
        const z = (Math.pow(r1, 2) - Math.pow(r4, 2) + Math.pow(this.MAX, 2)) / (2 * this.MAX);

        const result = {
            asteroidLocation: { x: Math.round(x), y: Math.round(y), z: Math.round(z) },
            zondCoordinates: this.history,
            zondsSpent: this.history.length
        };

        return { result };
    }
}

const finder = new AsteroidFinder();
console.log(JSON.stringify(finder.solve(), null, 2));
