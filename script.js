
{
  let a = 0;
  if (a === 0) {
    console.log('верно');
  } else {
    console.log('неверно');
  }
}


{
  let a = 5;
  if (a > 0) console.log(a + ' больше нуля');
  if (a < 10) console.log(a + ' меньше десяти');
  if (a >= 5) console.log(a + ' не меньше пяти');
  if (a <= 5) console.log(a + ' не больше пяти');
}


{
  let a = 10;
  if (a == 10) {
    console.log('a равно 10');
  } else {
    console.log('a не равно 10');
  }
}


{
  let a = 3;
  if (a != 10) {
    console.log('a не равно 10');
  } else {
    console.log('a равно 10');
  }
}


{
  let a = 7;
  let b = 4;
  if (a > b) {
    console.log('a больше b');
  } else {
    console.log('a не больше b');
  }
}


{
  let str = 'abc';
  if (str === 'abc') console.log('строки равны');
}


{
  console.log("'5' == 5:", '5' == 5);
}


{
  console.log("'5' === 5:", '5' === 5);
  console.log('5 === 5:', 5 === 5);
}


{
  console.log("'5' != 5:", '5' != 5);
  console.log("'5' !== 5:", '5' !== 5);
}


{
  let num = 7;
  if (num > 0 && num < 10) console.log('число от 0 до 10');
}


{
  let day = 'воскресенье';
  if (day === 'суббота' || day === 'воскресенье') console.log('выходной');
}


{
  console.log('true || false && false:', true || false && false);
}


{
  console.log('(true || false) && false:', (true || false) && false);
}


{
  let a = 3;
  if (!(a > 5)) console.log('a НЕ больше 5');
}


{
  let isAdult = true;
  if (isAdult === true) console.log('доступ разрешен');
}


{
  console.log('1 == true:', 1 == true);
  console.log('0 == false:', 0 == false);
  console.log('1 === true:', 1 === true);
}


{
  let flag = true;
  if (flag) console.log('flag истинный');
}


{
  let flag = false;
  if (!flag) console.log('flag ложный');
}


{
  let values = [0, 1, '', 'a', null, undefined, NaN];
  for (let value of values) {
    console.log(value, '->', value ? 'true' : 'false');
  }
}


{
  let a = true;
  let b = false;
  if (a && !b) console.log('a истинно, b ложно');
}


{
  let num = 2;
  if (num % 2 === 0) console.log('четное');
}


{
  let a = 1;
  if (a > 0) console.log('положительное');
  else console.log('не положительное');
}


{
  let a = -1;
  // без скобок к if относится только первая команда
  if (a > 0) console.log('эта строка не выведется');
  console.log('эта строка выведется всегда');
}


{
  let score = 75;
  if (score >= 90) {
    console.log('отлично');
  } else if (score >= 70) {
    console.log('хорошо');
  } else if (score >= 50) {
    console.log('удовлетворительно');
  } else {
    console.log('неудовлетворительно');
  }
}


{
  let age = 20;
  let hasTicket = true;
  if (age >= 18) {
    if (hasTicket) {
      console.log('можно войти');
    } else {
      console.log('нужен билет');
    }
  } else {
    console.log('вход с 18 лет');
  }
}


{
  let lang = 'kz';
  switch (lang) {
    case 'ru':
      console.log('Привет');
      break;
    case 'kz':
      console.log('Сәлем');
      break;
    case 'en':
      console.log('Hello');
      break;
    default:
      console.log('язык не найден');
  }
}


{
  let month = 1;
  switch (month) {
    case 12:
    case 1:
    case 2:
      console.log('зима');
      break;
    default:
      console.log('не зима');
  }
}


{
  let age = 17;
  let result = age >= 18 ? 'взрослый' : 'несовершеннолетний';
  console.log(result);
}


{
  let x = 5;
  let inRange = x > 0 && x < 10;
  console.log('x в диапазоне:', inRange);
}


{
  let answer = confirm('Вам уже есть 18 лет?');
  console.log('ответ:', answer);
}


{
  let outer = 'снаружи';
  if (true) {
    let inner = 'внутри';
    console.log(outer, inner);
  }
  // здесь переменная inner уже недоступна
}


{
  let message;
  if (true) {
    message = 'переменная объявлена до блока';
  }
  console.log(message);
}


{
  let min = 40;
  if (min < 15) console.log('первая четверть');
  else if (min < 30) console.log('вторая четверть');
  else if (min < 45) console.log('третья четверть');
  else console.log('четвертая четверть');
}


{
  let str = 'javascript';
  let arr = [1, 2, 3];
  if (str.length > 5) console.log('строка длиннее 5 символов');
  if (arr.length === 3) console.log('в массиве 3 элемента');
}


{
  let str = 'abcde';
  if (str[0] === 'a') console.log('первый символ a');
  if (str[str.length - 1] === 'e') console.log('последний символ e');
}


{
  let str = String(123321);
  let left = Number(str[0]) + Number(str[1]) + Number(str[2]);
  let right = Number(str[3]) + Number(str[4]) + Number(str[5]);
  console.log(left === right ? 'билет счастливый' : 'билет обычный');
}


{
  let num = 15;
  console.log('остаток от деления на 3:', num % 3);
  if (num % 3 === 0 && num % 5 === 0) console.log('делится на 3 и на 5');
}
