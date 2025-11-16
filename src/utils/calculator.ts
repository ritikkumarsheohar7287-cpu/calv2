export class CalculatorEngine {
  private static factorial(n: number): number {
    if (n < 0) throw new Error('Factorial of negative number');
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  }

  private static toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }

  private static toDegrees(radians: number): number {
    return radians * (180 / Math.PI);
  }

  public static evaluate(expression: string, isRadians: boolean = true): string {
    try {
      let expr = expression
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/π/g, Math.PI.toString())
        .replace(/e(?![0-9])/g, Math.E.toString());

      expr = expr.replace(/(\d+)!/g, (_, num) => {
        return this.factorial(parseFloat(num)).toString();
      });

      expr = expr.replace(/sin\((.*?)\)/g, (_, angle) => {
        const val = this.evaluateSimple(angle);
        return Math.sin(isRadians ? val : this.toRadians(val)).toString();
      });

      expr = expr.replace(/cos\((.*?)\)/g, (_, angle) => {
        const val = this.evaluateSimple(angle);
        return Math.cos(isRadians ? val : this.toRadians(val)).toString();
      });

      expr = expr.replace(/tan\((.*?)\)/g, (_, angle) => {
        const val = this.evaluateSimple(angle);
        return Math.tan(isRadians ? val : this.toRadians(val)).toString();
      });

      expr = expr.replace(/asin\((.*?)\)/g, (_, val) => {
        const result = Math.asin(this.evaluateSimple(val));
        return (isRadians ? result : this.toDegrees(result)).toString();
      });

      expr = expr.replace(/acos\((.*?)\)/g, (_, val) => {
        const result = Math.acos(this.evaluateSimple(val));
        return (isRadians ? result : this.toDegrees(result)).toString();
      });

      expr = expr.replace(/atan\((.*?)\)/g, (_, val) => {
        const result = Math.atan(this.evaluateSimple(val));
        return (isRadians ? result : this.toDegrees(result)).toString();
      });

      expr = expr.replace(/log\((.*?)\)/g, (_, val) => {
        return Math.log10(this.evaluateSimple(val)).toString();
      });

      expr = expr.replace(/ln\((.*?)\)/g, (_, val) => {
        return Math.log(this.evaluateSimple(val)).toString();
      });

      expr = expr.replace(/sqrt\((.*?)\)/g, (_, val) => {
        return Math.sqrt(this.evaluateSimple(val)).toString();
      });

      expr = expr.replace(/(\d+(?:\.\d+)?)\^(\d+(?:\.\d+)?)/g, (_, base, exp) => {
        return Math.pow(parseFloat(base), parseFloat(exp)).toString();
      });

      const result = this.evaluateSimple(expr);
      
      if (!isFinite(result)) {
        throw new Error('Math Error');
      }

      return this.formatResult(result);
    } catch (error) {
      throw new Error('Syntax Error');
    }
  }

  private static evaluateSimple(expr: string): number {
    return Function('"use strict"; return (' + expr + ')')();
  }

  private static formatResult(num: number): string {
    if (Number.isInteger(num)) {
      return num.toString();
    }
    
    const str = num.toString();
    if (str.length > 12) {
      if (Math.abs(num) < 0.000001 || Math.abs(num) > 1000000000) {
        return num.toExponential(6);
      }
      return num.toFixed(8).replace(/\.?0+$/, '');
    }
    
    return str;
  }
}
