import { add } from "./modules/math";
import { message } from "./modules/message";

const result = add(5, 7);

document.getElementById("app").innerHTML = `
  <h1>${message}</h1>
  <p>5 + 7 = ${result}</p>
`;