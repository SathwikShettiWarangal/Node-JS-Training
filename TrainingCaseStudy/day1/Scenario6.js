class ValidationError extends Error {}

class Employee {
  constructor(name, baseSalary) {
    if (!name || isNaN(baseSalary) || baseSalary <= 0) {
      throw new ValidationError("Invalid employee details");
    }
    this.name = name;
    this.baseSalary = Number(baseSalary);
  }
  calculateSalary() { return this.baseSalary; }
}

class Manager extends Employee {
  constructor(name, baseSalary, ...allowances) {
    super(name, baseSalary);
    this.allowances = allowances.map(Number);
    if (this.allowances.some(a => isNaN(a) || a < 0)) {
      throw new ValidationError("Invalid allowances");
    }
  }
  calculateSalary() { return super.calculateSalary() + this.allowances.reduce((a,b)=>a+b,0); }
}


class Payroll {
  static company = "TechCorp";
  constructor(employee) { this.employee = employee; }
  generateSummary(total, bonusApplied) {
    return {
      company: Payroll.company,
      name: this.employee.name,
      base: this.employee.baseSalary,
      allowances: this.employee.allowances || [],
      bonus: bonusApplied,
      total
    };
  }
}


const bonusClosure = percent => salary => salary + (salary * percent) / 100;


function disburseSalary(employee, bonusPercent) {
  const payroll = new Payroll(employee);
  const applyBonus = bonusClosure(bonusPercent);
  let month = 1;
  const interval = setInterval(() => {
    const salary = employee.calculateSalary();
    const final = applyBonus(salary);
    console.log(`Month ${month}:`, payroll.generateSummary(final, bonusPercent));
    if (month++ === 3) clearInterval(interval); 
  }, 1000);
}

const emp = new Employee("Alice", 30000);
const mgr = new Manager("Bob", 50000, 10000, 5000);

disburseSalary(emp, 10);
disburseSalary(mgr, 15);
