export function validateEquation(equation) {
  if (!equation || equation.length < 3) {
    return 'не хватает одного или нескольких операндов';
  }

  if (!/[+\-*/]/.test(equation)) {
    return 'в выражении должны использоваться только операторы +, -, /, *';
  }

  const operatorMatch = equation.match(/[+\-*/]/);
  const operatorIndex = operatorMatch.index;

  const left = equation.slice(0, operatorIndex);
  const right = equation.slice(operatorIndex + 1);

  if (!left || !right) {
    return 'не хватает одного или нескольких операндов';
  }

  if (!/^\d$/.test(left) || !/^\d$/.test(right)) {
    return 'операнды могут быть только числами';
  }

  return '';
}

export function calcEquation(equation) {
  if (validateEquation(equation) !== '') return '';

  const operatorMatch = equation.match(/[+\-*/]/);
  const operatorIndex = operatorMatch.index;
  const operator = operatorMatch[0];

  const left = Number(equation.slice(0, operatorIndex));
  const right = Number(equation.slice(operatorIndex + 1));

  switch (operator) {
    case '+':
      return String(left + right);
    case '-':
      return String(left - right);
    case '*':
      return String(left * right);
    case '/':
      return String(left / right);
    default:
      return '';
  }
}

