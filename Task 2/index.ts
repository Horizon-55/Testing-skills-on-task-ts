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